const fs = require("fs/promises");
const path = require("path");
const csv = require("csv-parser");
const ApiError = require("../utils/ApiError");
const { INTELLIGENCE_TYPES_SET } = require("../constants/intelligenceTypes");

const parseCsvFile = async (filePath) =>
  new Promise((resolve, reject) => {
    const rows = [];

    require("fs")
      .createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => rows.push(row))
      .on("end", () => resolve(rows))
      .on("error", reject);
  });

const parseJsonFile = async (filePath) => {
  const raw = await fs.readFile(filePath, "utf-8");
  const parsed = JSON.parse(raw);

  if (Array.isArray(parsed)) {
    return parsed;
  }

  if (Array.isArray(parsed.data)) {
    return parsed.data;
  }

  throw new ApiError(400, "JSON upload must contain an array or a { data: [] } object.");
};

const normalizeType = (type) => {
  if (!type) {
    throw new ApiError(400, "Each record must include a type.");
  }

  const normalizedType = String(type).trim().toUpperCase();

  if (!INTELLIGENCE_TYPES_SET.has(normalizedType)) {
    throw new ApiError(400, `Invalid type "${type}". Use OSINT, HUMINT, or IMINT.`);
  }

  return normalizedType;
};

const normalizeCoordinate = (value, fieldName) => {
  const numericValue = Number(value);

  if (Number.isNaN(numericValue)) {
    throw new ApiError(400, `${fieldName} must be a valid number.`);
  }

  return numericValue;
};

const normalizeRecord = (record, fallbackImageUrl = "") => {
  const type = normalizeType(record.type);
  const lat = normalizeCoordinate(record.lat, "lat");
  const lng = normalizeCoordinate(record.lng, "lng");
  const description = String(record.description || "").trim();

  if (!description) {
    throw new ApiError(400, "Each record must include a description.");
  }

  return {
    type,
    lat,
    lng,
    description,
    imageUrl: String(record.imageUrl || record.image || fallbackImageUrl || "").trim()
  };
};

const parseUploadedFile = async (file, body = {}) => {
  if (!file) {
    throw new ApiError(400, "A file is required.");
  }

  if (file.mimetype.startsWith("image/")) {
    return [
      normalizeRecord(
        {
          type: body.type,
          lat: body.lat,
          lng: body.lng,
          description: body.description,
          imageUrl: `/uploads/${file.filename}`
        },
        `/uploads/${file.filename}`
      )
    ];
  }

  const extension = path.extname(file.originalname).toLowerCase();
  let records = [];

  if (file.mimetype === "text/csv" || extension === ".csv") {
    records = await parseCsvFile(file.path);
  } else if (file.mimetype === "application/json" || extension === ".json") {
    records = await parseJsonFile(file.path);
  } else {
    throw new ApiError(400, "Unsupported upload format.");
  }

  if (!Array.isArray(records) || records.length === 0) {
    throw new ApiError(400, "Uploaded file does not contain any records.");
  }

  return records.map((record) => normalizeRecord(record));
};

module.exports = {
  parseUploadedFile
};
