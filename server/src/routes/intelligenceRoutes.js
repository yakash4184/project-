const express = require("express");
const { getAllData } = require("../controllers/intelligenceController");

const router = express.Router();

router.get("/", getAllData);

module.exports = router;
