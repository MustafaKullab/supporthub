const createPagination = (page = 1, limit = 5, totalItems) => {
  const totalPages = Math.ceil(totalItems / limit);

  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;
  const skip = (page - 1) * limit;

  return {
    page,
    limit,
    totalRequests: totalItems,
    totalPages,
    hasNextPage,
    hasPrevPage,
    skip,
  };
};

module.exports = createPagination;
