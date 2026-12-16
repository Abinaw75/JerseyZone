import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  Plus,
  Minus,
  ArrowLeft,
  Check,
} from "lucide-react";

import API from "../api/axios";
import { useCart } from "../context/CartContext.jsx";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  const [added, setAdded] = useState(false);

  // Fetch product from MongoDB
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/products/${id}`);

        const productData =
          response.data.product || response.data;

        setProduct(productData);
        setSelectedImage(productData.image || "");
        setSelectedSize(
          productData.sizes?.includes("M")
            ? "M"
            : productData.sizes?.[0] || ""
        );
      } catch (err) {
        console.error("Product fetch error:", err);
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (error || !product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  const images = [
    product.image,
    ...(product.images || []),
  ].filter(Boolean);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      id: product._id,
      size: selectedSize,
      quantity,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart({
      ...product,
      id: product._id,
      size: selectedSize,
      quantity,
    });

    navigate("/checkout");
  };

  return (
    <section className="product-details-page">
      <Link to="/shop" className="back-link">
        <ArrowLeft size={18} />
        Back to Shop
      </Link>

      <div className="product-details-container">

        {/* PRODUCT IMAGES */}

        <div className="product-gallery">
          <div className="main-product-image">
            <img src={selectedImage} alt={product.name} />

            <span className="detail-badge">
              {product.badge}
            </span>

            <button className="detail-wishlist">
              <Heart size={20} />
            </button>
          </div>

          <div className="thumbnail-gallery">
            {images.map((image, index) => (
              <button
                key={index}
                className={
                  selectedImage === image
                    ? "thumbnail active"
                    : "thumbnail"
                }
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-details-info">
          <p className="detail-team">{product.team}</p>

          <h1>{product.name}</h1>

          <p className="detail-season">
            Season {product.season}
          </p>

          <div className="detail-price">
            <span>₹{product.price}</span>

            {product.oldPrice > product.price && (
              <>
                <del>₹{product.oldPrice}</del>

                <span className="discount">
                  {Math.round(
                    ((product.oldPrice - product.price) /
                      product.oldPrice) *
                      100
                  )}
                  % OFF
                </span>
              </>
            )}
          </div>

          <p className="detail-description">
            {product.description ||
              "Support your favorite football club with this premium jersey."}
          </p>

          {/* SIZE SELECTION */}

          <div className="size-section">
            <div className="size-heading">
              <h3>Select Size</h3>
              <span>Size Guide</span>
            </div>

            <div className="size-options">
              {(product.sizes || []).map((size) => (
                <button
                  key={size}
                  className={
                    selectedSize === size
                      ? "size-btn active"
                      : "size-btn"
                  }
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY */}

          <div className="quantity-section">
            <h3>Quantity</h3>

            <div className="quantity-selector">
              <button
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                disabled={quantity <= 1}
              >
                <Minus size={16} />
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((prev) =>
                    Math.min(10, prev + 1)
                  )
                }
                disabled={quantity >= 10}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* ACTION BUTTONS */}

          <div className="product-action-buttons">
            <button
              className="detail-add-cart"
              onClick={handleAddToCart}
              disabled={!selectedSize}
            >
              {added ? (
                <>
                  <Check size={20} />
                  ADDED TO CART
                </>
              ) : (
                <>
                  <ShoppingCart size={20} />
                  ADD TO CART
                </>
              )}
            </button>

            <button
              className="detail-buy-now"
              onClick={handleBuyNow}
              disabled={!selectedSize}
            >
              BUY NOW
            </button>
          </div>

          <div className="product-benefits">
            <p>✓ Premium Quality Jersey</p>
            <p>✓ Secure Shopping</p>
            <p>✓ Easy Returns</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;