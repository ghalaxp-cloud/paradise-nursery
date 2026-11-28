
import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import ProductList from "./ProductList";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <h1>Welcome to Paradise Nursery</h1>
      <button onClick={() => navigate("/products")}>
        Get Started
      </button>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductList />} />
    </Routes>
  );
}

export default App;
