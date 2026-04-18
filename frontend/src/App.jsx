import React, { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Watch", price: 5000 },
    { id: 4, name: "Shoes", price: 3000 },
    { id: 5, name: "Tablet", price: 25000 }
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>MERN Performance Optimization</h1>

      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.map((item) => (
        <div className="card" key={item.id}>
          <h3>{item.name}</h3>
          <p>₹ {item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default App;