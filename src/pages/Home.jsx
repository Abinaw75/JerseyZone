
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import API from "../api/axios";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        const productData = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        setProducts(productData);
      } catch (err) {
        console.error("Home products error:", err);
        setError("Unable to load featured jerseys.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <Hero />

      <section className="products-section" id="categories">
        <div className="section-heading">
          <div>
            <p className="section-tag">OUR COLLECTION</p>
            <h2>
              FEATURED <span>JERSEYS</span>
            </h2>
          </div>

          <Link to="/shop" className="view-all">
            VIEW ALL →
          </Link>
        </div>

        <div className="product-grid">
          {loading ? (
            <p>Loading jerseys...</p>
          ) : error ? (
            <p>{error}</p>
          ) : products.length > 0 ? (
            products.slice(0, 4).map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))
          ) : (
            <p>No jerseys available.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
