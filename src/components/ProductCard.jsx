import { Link } from "react-router-dom";
import { ShoppingBag, Heart } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="product-badge">
          {product.badge}
        </span>

        <button className="wishlist-btn">
          <Heart size={18} />
        </button>

        <Link
          to={`/product/${product._id}`}
          className="quick-view"
        >
          QUICK VIEW
        </Link>
      </div>

      <div className="product-info">
        <p className="product-team">{product.team}</p>

        <h3>{product.name}</h3>

        <p className="product-season">{product.season}</p>

        <div className="product-price">
          <span>₹{product.price}</span>

          {product.oldPrice > product.price && (
            <del>₹{product.oldPrice}</del>
          )}
        </div>

        <Link
          to={`/product/${product._id}`}
          className="add-cart-btn"
        >
          <ShoppingBag size={17} />
          VIEW PRODUCT
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;