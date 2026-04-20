const asyncHandler = require("../middlewares/asyncHandler");
const { INTELLIGENCE_TYPES_SET } = require("../constants/intelligenceTypes");
const intelligenceService = require("../services/intelligenceService");
const ApiError = require("../utils/ApiError");

const getAllData = asyncHandler(async (req, res) => {
  const requestedType = req.query.type ? String(req.query.type).trim().toUpperCase() : "";

  if (requestedType && !INTELLIGENCE_TYPES_SET.has(requestedType)) {
    throw new ApiError(400, "Invalid type filter. Use OSINT, HUMINT, or IMINT.");
  }

  const data = await intelligenceService.getPoints({
    type: requestedType || undefined
  });

  res.status(200).json({
    success: true,
    count: data.length,
    data
  });
});

module.exports = {
  getAllData
};
