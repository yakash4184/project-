const fs = require("fs");
const path = require("path");
const multer = require("multer");
const ApiError = require("../utils/ApiError");

const uploadsDirectory = path.join(__dirname, "../../uploads");
fs.mkdirSync(uploadsDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, uploadsDirectory);
  },
  filename: (_req, file, callback) => {
    const safeName = file.originalname.replace(/\s+/g, "-").toLowerCase();
    callback(null, `${Date.now()}-${safeName}`);
  }
});

const allowedMimeTypes = [
  "application/json",
  "text/csv",
  "text/plain",
  "application/octet-stream",
  "application/vnd.ms-excel",
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp"
];

const upload = multer({
  storage,
  limits: {
    fileSize: Number(process.env.MAX_FILE_SIZE_MB || 10) * 1024 * 1024
  },
  fileFilter: (_req, file, callback) => {
    const extension = path.extname(file.originalname || "").toLowerCase();
    const isAllowedExtension = [".csv", ".json", ".png", ".jpg", ".jpeg", ".webp"].includes(
      extension
    );

    if (allowedMimeTypes.includes(file.mimetype) || isAllowedExtension) {
      callback(null, true);
      return;
    }

    callback(new ApiError(400, "Unsupported file type. Upload CSV, JSON, PNG, JPG, or WEBP."));
  }
});

module.exports = upload;
