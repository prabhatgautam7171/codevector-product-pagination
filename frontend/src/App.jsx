import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useEffect } from "react";
import axios from "axios";


function App() {

  const [products, setProducts] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [snapshotTime, setSnapshotTime] = useState(null);

  const fetchProducts = async (currentCursor = null) => {
    try {
      setLoading(true);

      const params = {};

      if (currentCursor) {
        params.cursor = currentCursor;
      }

      if (snapshotTime) {
        params.snapshotTime = snapshotTime;
      }

      const { data } = await axios.get(
        "https://codevector-product-pagination-n2i3.onrender.com/products",
        { params }
      );

      setProducts((prev) =>
        currentCursor
          ? [...prev, ...data.products]
          : data.products
      );

      setCursor(data.nextCursor);

      if (!snapshotTime && data.snapshotTime) {
        setSnapshotTime(data.snapshotTime);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div
          key={product._id}
          style={{
            border: "1px solid #ddd",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{product.name}</h3>
          <p>Category: {product.category}</p>
          <p>Price: ₹{product.price}</p>
        </div>
      ))}

      <button
        onClick={() => fetchProducts(cursor)}
        disabled={!cursor || loading}
      >
        {loading ? "Loading..." : "Load More"}
      </button>
    </div>
  );
}

export default App;

