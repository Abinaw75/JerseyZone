
import { useEffect, useState } from "react";
import API from "../api/axios";
import "./Admin.css";

const initialForm = {
  name: "",
  team: "",
  category: "",
  season: "",
  price: "",
  oldPrice: "",
  image: "",
  stock: "",
  sizes: "S, M, L, XL, XXL",
  description: "",
};

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch products from MongoDB
  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error(error);
      setMessage("Failed to fetch products.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update product
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const productData = {
      ...form,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : undefined,
      stock: Number(form.stock),
      sizes: form.sizes
        .split(",")
        .map((size) => size.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
        setMessage("Jersey updated successfully!");
      } else {
        await API.post("/products", productData);
        setMessage("Jersey added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      await fetchProducts();
    } catch (error) {
      console.error(error.response?.data || error);
      setMessage(
        error.response?.data?.message || "Failed to save jersey."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load product into form for editing
  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      team: product.team || "",
      category: product.category || "",
      season: product.season || "",
      price: product.price ?? "",
      oldPrice: product.oldPrice ?? "",
      image: product.image || "",
      stock: product.stock ?? "",
      sizes: Array.isArray(product.sizes)
        ? product.sizes.join(", ")
        : "S, M, L, XL, XXL",
      description: product.description || "",
    });

    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete product
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this jersey?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/products/${id}`);
      setMessage("Jersey deleted successfully!");
      await fetchProducts();

      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }
    } catch (error) {
      console.error(error.response?.data || error);
      setMessage("Failed to delete jersey.");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage("");
  };
  const handleLogout = () => {
  localStorage.removeItem("adminToken");
  window.location.href = "/admin-login";
};

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>JerseyZone Admin</h1>
          <p>Manage your football jersey inventory</p>
        </div>

        <div className="admin-header-actions">
  <div className="admin-count">
    Total Products: {products.length}
  </div>

  <button className="logout-btn" onClick={handleLogout}>
    Logout
  </button>
</div>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Jersey" : "Add New Jersey"}</h2>

        {message && <p className="admin-message">{message}</p>}

        <div className="admin-form-grid">
          <input
            name="name"
            placeholder="Jersey Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="team"
            placeholder="Team Name"
            value={form.team}
            onChange={handleChange}
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            name="season"
            placeholder="Season (e.g. 2025/26)"
            value={form.season}
            onChange={handleChange}
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            min="0"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="oldPrice"
            type="number"
            placeholder="Old Price (optional)"
            min="0"
            value={form.oldPrice}
            onChange={handleChange}
          />

          <input
            name="stock"
            type="number"
            placeholder="Stock Quantity"
            min="0"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <input
            name="sizes"
            placeholder="Sizes (comma separated)"
            value={form.sizes}
            onChange={handleChange}
          />

          <input
            name="image"
            placeholder="Product Image URL"
            value={form.image}
            onChange={handleChange}
            required
          />
        </div>

        <textarea
          name="description"
          placeholder="Jersey Description"
          value={form.description}
          onChange={handleChange}
          rows="4"
        />

        {form.image && (
          <div className="admin-image-preview">
            <img src={form.image} alt="Jersey preview" />
          </div>
        )}

        <div className="admin-form-actions">
          <button type="submit" disabled={loading}>
            {loading
              ? "Saving..."
              : editingId
              ? "Update Jersey"
              : "Add Jersey"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <section className="admin-products">
        <h2>Manage Jerseys</h2>

        {products.length === 0 ? (
          <p>No jerseys found in MongoDB.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Jersey</th>
                  <th>Team</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <img
                        className="admin-product-image"
                        src={product.image}
                        alt={product.name}
                      />
                    </td>

                    <td>{product.name}</td>
                    <td>{product.team}</td>
                    <td>₹{product.price}</td>
                    <td>{product.stock}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(product._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Admin;
