const Comment = require("../models/Comment");

const createCommentRep = async (data) => {
  const comment = await Comment.create({
    requestId: data.requestId,
    employeeId: data.employeeId,
    body: data.body,
  });

  await comment.populate("employeeId", "_id name role");
  return comment;
};

const getCommentsRep = async (requestId) => {
  return await Comment.find({ requestId })
    .sort({ createdAt: 1 })
    .populate("employeeId", "_id name role");
};

module.exports = { createCommentRep, getCommentsRep };
