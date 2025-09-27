const ztpriceshistory = require("./../models/mongodb/ztpriceshistory.js");

async function GetAllPricesHistory() {
  try {
    const data = await ztpriceshistory.find().lean();
    return JSON.stringify(data);
  } catch (error) {
    console.error("Error fetching prices history:", error);
    throw error;
  }
}

module.exports = { GetAllPricesHistory };
