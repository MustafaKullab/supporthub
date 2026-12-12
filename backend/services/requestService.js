const STATUS = require("../constants/httpStatus");
const mongoose = require("mongoose");

const {
  createRequestRep,
  countOfRequestsEmployeeRep,
  countOfAllRequestsRep,
  employeeRequestsRep,
  allRequestsRep,
  specRequestRep,
  updateStatusRep,
  getRequestById,
  getEmployeeRequestStats,
  getRecentRequests,
} = require("../repositories/requestRepo");
const createError = require("../utils/createError");
const createPagination = require("../utils/createPagination.js");

const createRequestServ = async (data) => {
  if (!mongoose.Types.ObjectId.isValid(data.employeeId)) {
    throw createError(STATUS.BAD_REQUEST, "Not valid mongoId");
  }

  const request = await createRequestRep(data);
  return request;
};

const employeeRequestsSrv = async (employeeId, rawPage, rawLimit) => {
  if (!mongoose.Types.ObjectId.isValid(employeeId)) {
    throw createError(STATUS.BAD_REQUEST, "Not valid mongoId");
  }

  const page = rawPage === undefined ? 1 : Number(rawPage);
  const limit = rawLimit === undefined ? 5 : Number(rawLimit);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 10
  ) {
    throw createError(STATUS.BAD_REQUEST, "Invalid pagination parameters");
  }

  //   Create Pagination
  const totalRequests = await countOfRequestsEmployeeRep(employeeId);

  const pagination = createPagination(page, limit, totalRequests);

  const requests = await employeeRequestsRep(employeeId, pagination);
  return { requests, pagination };
};

const allRequestsSrv = async (pageRow, limitRow) => {
  const page = pageRow === undefined ? 1 : Number(pageRow);
  const limit = limitRow === undefined ? 5 : Number(limitRow);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 100
  )
    throw createError(STATUS.BAD_REQUEST, "Invalid pagination parameters");

  const totalRequests = await countOfAllRequestsRep();

  const pagination = createPagination(page, limit, totalRequests);
  const requests = await allRequestsRep(pagination);
  return { pagination, requests };
};

const specRequestSrv = async (requestId, employeeId, role) => {
  if (!mongoose.Types.ObjectId.isValid(requestId)) {
    throw createError(STATUS.BAD_REQUEST, "Not valid mongoId");
  }

  const request = await specRequestRep(requestId);

  if (!request) {
    throw createError(STATUS.NOT_FOUND, "Not Found");
  }

  if (role === "admin") return request;

  if (String(request.employeeId?._id) !== String(employeeId)) {
    throw createError(STATUS.NOT_FORBIDDEN, "Not allow");
  }

  return request;
};

const updateStatusSrv = async (data) => {
  const statusArr = ["open", "in_progress", "resolved", "closed"];

  if (!data.status || !statusArr.includes(data.status)) {
    throw createError(STATUS.BAD_REQUEST, "Please Enter a Valid Status");
  }

  if (!mongoose.Types.ObjectId.isValid(data.requestId)) {
    throw createError(STATUS.BAD_REQUEST, "Not valid mongoId");
  }

  const request = await getRequestById(data.requestId);

  if (!request) {
    throw createError(STATUS.NOT_FOUND, "Not Found");
  }

  if (
    (request.status === "open" && data.status === "in_progress") ||
    (request.status === "in_progress" && data.status === "resolved") ||
    (request.status === "resolved" && data.status === "closed") ||
    (request.status === "resolved" && data.status === "in_progress")
  ) {
    const updatedRequest = await updateStatusRep(data);
    return updatedRequest;
  } else {
    throw createError(STATUS.CONFLICT, "Not Allow");
  }
};

const getSummarySrv = async (employeeId) => {
  if (!mongoose.Types.ObjectId.isValid(employeeId)) {
    throw createError(STATUS.BAD_REQUEST, "Not valid mongoId");
  }

  const resultStatus = {
    openRequests: 0,
    resolvedRequests: 0,
    inProgressRequests: 0,
    closedRequests: 0,
  };

  const totalRequests = await countOfRequestsEmployeeRep(employeeId);
  const totalStatus = await getEmployeeRequestStats(employeeId);

  totalStatus.forEach((status) => {
    if (status._id === "open") {
      resultStatus.openRequests = status.count;
    }

    if (status._id === "resolved") {
      resultStatus.resolvedRequests = status.count;
    }

    if (status._id === "in_progress") {
      resultStatus.inProgressRequests = status.count;
    }

    if (status._id === "closed") {
      resultStatus.closedRequests = status.count;
    }
  });

  const recentRequests = await getRecentRequests(employeeId);

  return {
    summary: {
      totalRequests,
      ...resultStatus,
    },
    recentRequests,
  };
};

module.exports = {
  createRequestServ,
  employeeRequestsSrv,
  allRequestsSrv,
  specRequestSrv,
  updateStatusSrv,
  getSummarySrv,
};
