app.get("/products", async (req, res) => {
  const data = await Product.find()
    .select("name price")
    .lean();

  res.json(data);
});