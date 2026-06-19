const mongoose = require("mongoose");

const rewardSchema = new mongoose.Schema({
  brand: String,
  pointsRequired: Number,
  code: String,
  expiry: Date
});

module.exports = mongoose.model("Reward", rewardSchema);