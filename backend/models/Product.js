const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, index: true },
  price: Number,
  category: String
});

module.exports = mongoose.model("Product", productSchema);