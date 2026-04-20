require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const { seedSampleDataIfEmpty } = require("./services/intelligenceService");

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {
    await connectDB();
    await seedSampleDataIfEmpty();

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
