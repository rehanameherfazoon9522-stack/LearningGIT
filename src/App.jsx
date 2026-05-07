/*import Field from './component/field'
import './component/Field.css'


function App() {
  return (
    <div>
      <Field></Field>
    </div>
  )
}

export default <App>*/ 

import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("Failed to fetch data");

        const data = await res.json();
        setProducts(data.products); // IMPORTANT
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
   /* <div style={{ padding: "20px" }}>
      <h2>Product List</h2>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Thumbnail</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price ($)</th>
            <th>Rating</th>
            <th>Stock</th>
            <th>Brand</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>

              <td>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  width="50"
                />
              </td>

              <td>{product.title}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td>{product.rating}</td>
              <td>{product.stock}</td>
              <td>{product.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>*/
    <div style={{ padding: "20px" }}>
  <h2>Product List</h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "20px",
    }}
  >
    {products.map((product) => (
      <div
        key={product.id}
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "15px",
          textAlign: "center",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{ width: "100%", height: "150px", objectFit: "cover" }}
        />

        <h3>{product.title}</h3>
        <p><b>Category:</b> {product.category}</p>
        <p><b>Price:</b> ${product.price}</p>
        <p><b>Rating:</b> {product.rating}</p>
        <p><b>Stock:</b> {product.stock}</p>
        <p><b>Brand:</b> {product.brand}</p>
      </div>
    ))}
  </div>
</div>
  );
}

export default App;