const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  category: String,
  fee: Number,
  date: String,
  description: String,
  sellerEmail: String,
  imageUrl: String
});

module.exports = mongoose.model("Event", eventSchema);
