const asyncHandler = require("../middlewares/asyncHandler");
const intelligenceService = require("../services/intelligenceService");
const { parseUploadedFile } = require("../services/fileParserService");

const uploadData = asyncHandler(async (req, res) => {
  const normalizedPoints = await parseUploadedFile(req.file, req.body);
  const createdPoints = await intelligenceService.createPoints(normalizedPoints);

  res.status(201).json({
    success: true,
    message: "Upload processed successfully.",
    insertedCount: createdPoints.length,
    data: createdPoints
  });
});

module.exports = {
  uploadData
};
