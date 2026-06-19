import { useState, useEffect } from "react";

function ProductCart() {
  const [product, setProduct] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  useEffect(() => {
    console.log("Cart Updated");
  }, [cart]);

  const addToCart = () => {
    setCart([...cart, product]);
    setProduct("");
  };

  return (
    <div>
      <h2>Product Cart System</h2>

      <input
        type="text"
        placeholder="Enter Product Name"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <button onClick={addToCart}>
        Add to Cart
      </button>

      <h3>Cart Items</h3>

      <ul>
        {cart.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProductCart;