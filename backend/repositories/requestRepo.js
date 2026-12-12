const mongoose = require("mongoose");
const Request = require("../models/Request");

const createRequestRep = async (data) => {
  const request = await Request.create({
    employeeId: data.employeeId,
    title: data.title,
    description: data.description,
    priority: data.priority,
    status: data.status,
  });

  return request;
};

const countOfRequestsEmployeeRep = async (employeeId) => {
  const requestsCount = await Request.countDocuments({ employeeId });

  return requestsCount;
};

const countOfAllRequestsRep = async () => {
  const requestsCount = await Request.countDocuments();

  return requestsCount;
};

const employeeRequestsRep = async (employeeId, pagination) => {
  const requests = Request.find({ employeeId })
    .sort({ createdAt: -1, _id: -1 })
    .limit(pagination.limit)
    .skip(pagination.skip);

  return requests;
};

const allRequestsRep = async (pagination) => {
  const requests = Request.find()
    .limit(pagination.limit)
    .skip(pagination.skip)
    .populate("employeeId", "name -_id")
    .sort({ createdAt: -1, _id: -1 });

  return requests;
};

const specRequestRep = async (requestId) => {
  const request = Request.findById(requestId).populate("employeeId", "name");

  return request;
};

const updateStatusRep = async (data) => {
  const request = Request.findByIdAndUpdate(
    data.requestId,
    { status: data.status },
    { new: true }
  );
  return request;
};

const getRequestById = async (requestId) => {
  return await Request.findById(requestId);
};

const getEmployeeRequestStats = async (employeeId) => {
  const status = await Request.aggregate([
    {
      $match: {
        employeeId: new mongoose.Types.ObjectId(employeeId),
      },
    },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ]);

  return status;
};

const getRecentRequests = async (employeeId) => {
  return await Request.find({ employeeId })
    .sort({ createdAt: -1, _id: -1 })

    .limit(3)
    .select("_id title status priority createdAt");
};

module.exports = {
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
};
