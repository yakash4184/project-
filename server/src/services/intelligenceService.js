const IntelligencePoint = require("../models/IntelligencePoint");
const sampleIntelligenceData = require("../data/sampleIntelligenceData");

const getPoints = async (filters = {}) => {
  const query = {};

  if (filters.type) {
    query.type = filters.type;
  }

  return IntelligencePoint.find(query).sort({ createdAt: -1 });
};

const createPoints = async (points) => {
  return IntelligencePoint.insertMany(points);
};

const seedSampleDataIfEmpty = async () => {
  const existingCount = await IntelligencePoint.countDocuments();

  if (existingCount === 0) {
    await IntelligencePoint.insertMany(sampleIntelligenceData);
    console.log("Sample intelligence data seeded.");
  }
};

module.exports = {
  getPoints,
  createPoints,
  seedSampleDataIfEmpty
};
