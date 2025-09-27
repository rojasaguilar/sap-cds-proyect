const mongoose = require("mongoose");
const dotenvXConfig = require("./dotenvXConfig.js");

const connectDB = async () => {
  try {
    const db = await mongoose.connect(dotenvXConfig.CONNECTION_STRING, {});
    console.log("Database is connected to: ", db.connection.name);
  } catch (error) {
    console.log("Error: ", error);
  }
};

module.exports = connectDB;
