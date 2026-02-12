const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    userEmail: String
  },
  { timestamps: true }
);

wishlistSchema.index({ userEmail: 1, productId: 1 }, { unique: true });

module.exports = mongoose.model("Wishlist", wishlistSchema);
