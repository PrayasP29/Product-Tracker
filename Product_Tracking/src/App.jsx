import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    quantity: ""
  });

  // Fetch products from FastAPI
  const fetchProducts = async () => {
    const res = await fetch(`${API_URL}/products`);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add or update product in backend
  const handleAddProduct = async (e) => {
    e.preventDefault();

    const method = products.find((p) => p.id == formData.id) ? "PUT" : "POST";

    const url =
      method === "PUT"
        ? `${API_URL}/products?id=${formData.id}`
        : `${API_URL}/products`;

    await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    fetchProducts();

    setFormData({
      id: "",
      name: "",
      description: "",
      price: "",
      quantity: ""
    });

    setIsEditing(false);
  };

  // Delete product
  const deleteProduct = async (id) => {
    await fetch(`${API_URL}/products?id=${id}`, {
      method: "DELETE"
    });

    fetchProducts();
  };

  const editProduct = (product) => {
    setFormData(product);
    setIsEditing(true);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-container">

      <h1>Product Tracker</h1>

      {/* Add Product Form */}
      <form className="product-form" onSubmit={handleAddProduct}>

        <input
          name="id"
          placeholder="ID"
          value={formData.id}
          onChange={handleChange}
          disabled={isEditing}
        />

        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
        />

        <button className="add-button">Add Product</button>

      </form>

      {/* Search Bar */}
      <input
        className="search-bar"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Product Table */}
      <div className="table-container">
        <table className="product-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.description}</td>
                <td>{product.price}</td>
                <td>{product.quantity}</td>

                <td>
                  <button
                    onClick={() => editProduct(product)}
                    className="add-button"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="add-button"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default App;