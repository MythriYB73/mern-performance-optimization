const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const compression = require("compression");
const Product = require("./models/Product");

const app = express();

app.use(cors());
app.use(express.json());
app.use(compression());

// API response time logger
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    console.log(`${req.method} ${req.url} - ${Date.now() - start}ms`);
  });

  next();
});

// Sample data
const products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Phone", price: 20000, category: "Electronics" },
  { id: 3, name: "Watch", price: 5000, category: "Fashion" },
  { id: 4, name: "Shoes", price: 3000, category: "Fashion" },
  { id: 5, name: "Tablet", price: 25000, category: "Electronics" }
];

// Products API with pagination
app.get("/products", (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 2;

  const start = (page - 1) * limit;
  const end = start + limit;

  const result = products.slice(start, end).map(item => ({
    id: item.id,
    name: item.name,
    price: item.price
  }));

  res.json(result);
});

// MongoDB explain route
app.get("/explain", async (req, res) => {
  try {
    const result = await Product.find({ name: "Laptop" }).explain("executionStats");
    res.json(result);
  } catch (error) {
    res.json({ message: "Explain route working, but no DB data yet." });
  }
});

// Connect MongoDB then start server
mongoose.connect("mongodb://127.0.0.1:27017/mernopt")
.then(() => {
  console.log("MongoDB Connected");

  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
})
.catch(err => console.log(err));