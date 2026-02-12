const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/student_olx")
  .then(() => console.log("✅ MongoDB connected (Compass)"))
  .catch(err => console.log("❌ DB Error:", err));
