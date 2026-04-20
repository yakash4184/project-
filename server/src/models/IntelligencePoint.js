const mongoose = require("mongoose");
const { INTELLIGENCE_TYPES } = require("../constants/intelligenceTypes");

const intelligencePointSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: INTELLIGENCE_TYPES,
      required: true,
      trim: true
    },
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    imageUrl: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("IntelligencePoint", intelligencePointSchema);
