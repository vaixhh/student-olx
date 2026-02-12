const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: String,
    category: String,
    fee: Number,
    date: String,
    description: String,
    sellerEmail: String,
    imageUrl: String
  },
  { timestamps: true }
);

productSchema.index({ category: 1, updatedAt: -1 });

module.exports = mongoose.model("Product", productSchema);
