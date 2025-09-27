const express = require("express");
const cds = require("@sap/cds");
const cors = require("cors");
const connectDB = require('./src/config/connectToMongoDB.js')

module.exports = async (o) => {
  try {
    const app = express();

    app.use(express.json({ limit: "500kb" }));
    app.use(cors());
    o.app = app;
    connectDB()
    o.app.httpServer = await cds.server(o);

    return o.app.httpServer;
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};
