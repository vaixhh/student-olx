const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");

require("./db"); // MongoDB connection
const Product = require("./productModel");
const Wishlist = require("./wishlistModel");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ================= MULTER CONFIG =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ================= ROUTES =================

// ADD PRODUCT
app.post("/add-product", upload.single("image"), async (req, res) => {
  try {
    const { name, category, fee, date, description, sellerEmail } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const newProduct = new Product({
      name,
      category,
      fee,
      date,
      description,
      sellerEmail,
      imageUrl: req.file.filename
    });

    await newProduct.save();
    res.status(201).json({ message: "Product added successfully" });

  } catch (error) {
    console.error("Add Product Error:", error);
    res.status(500).json({ message: "Failed to add product" });
  }
});

// GET ALL PRODUCTS (recently updated first)
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ updatedAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

// DELETE PRODUCT
app.delete("/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

// UPDATE PRODUCT
app.put("/products/:id", async (req, res) => {
  try {
    const { name, category, fee, date, description } = req.body;
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { name, category, fee, date, description },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

// ================= WISHLIST =================

// ADD TO WISHLIST
app.post("/wishlist", async (req, res) => {
  try {
    const { productId, userEmail } = req.body;

    if (!productId || !userEmail) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const wish = await Wishlist.create({ productId, userEmail });
    res.status(201).json({ message: "Added to wishlist", wishlist: wish });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({ message: "Already in wishlist" });
    }
    console.error("Wishlist Error:", error);
    res.status(500).json({ message: "Failed to add to wishlist" });
  }
});

// GET WISHLIST (by user)
app.get("/wishlist", async (req, res) => {
  try {
    const { userEmail } = req.query;
    if (!userEmail) {
      return res.status(400).json({ message: "userEmail required" });
    }

    const wishlist = await Wishlist.find({ userEmail })
      .sort({ createdAt: -1 })
      .populate("productId");

    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch wishlist" });
  }
});

// REMOVE FROM WISHLIST
app.delete("/wishlist/:id", async (req, res) => {
  try {
    await Wishlist.findByIdAndDelete(req.params.id);
    res.json({ message: "Removed from wishlist" });
  } catch (error) {
    res.status(500).json({ message: "Failed to remove from wishlist" });
  }
});

// AGGREGATION: PRODUCTS COUNT BY CATEGORY
app.get("/products/summary/category", async (req, res) => {
  try {
    const summary = await Product.aggregate([
      { $match: { category: { $ne: null } } },
      {
        $group: {
          _id: "$category",
          totalProducts: { $sum: 1 }
        }
      },
      { $sort: { totalProducts: -1 } }
    ]);

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: "Failed to aggregate products" });
  }
});

// EXPLAIN QUERY (index check)
app.get("/products/explain", async (req, res) => {
  try {
    const category = req.query.category || "";
    const explanation = await Product.find({ category })
      .sort({ updatedAt: -1 })
      .explain("executionStats");
    res.json(explanation);
  } catch (error) {
    res.status(500).json({ message: "Explain failed" });
  }
});

// ================= SERVER =================
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
