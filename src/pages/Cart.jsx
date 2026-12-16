import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

function Cart() {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="empty-cart">
          <ShoppingBag size={60} />

          <h1>YOUR CART IS EMPTY</h1>

          <p>
            Looks like you haven't added any jerseys yet.
          </p>

          <Link to="/shop" className="continue-shopping">
            EXPLORE JERSEYS
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-header">
        <div>
          <p className="section-tag">YOUR COLLECTION</p>
          <h1>
            SHOPPING <span>CART</span>
          </h1>
        </div>

        <p>{cartItems.length} product(s)</p>
      </div>

      <div className="cart-layout">
        {/* CART ITEMS */}

        <div className="cart-items">
          {cartItems.map((item) => (
            <div
              className="cart-item"
              key={`${item.id}-${item.size}`}
            >
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="cart-item-info">
                <p className="cart-team">{item.team}</p>

                <h3>{item.name}</h3>

                <p className="cart-size">
                  Size: <strong>{item.size}</strong>
                </p>

                <p className="cart-item-price">
                  ₹{item.price}
                </p>

                <div className="cart-item-actions">
                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      disabled={item.quantity >= 10}
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() =>
                      removeFromCart(item.id, item.size)
                    }
                  >
                    <Trash2 size={16} />
                    REMOVE
                  </button>
                </div>
              </div>

              <div className="cart-item-total">
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}

          <Link to="/shop" className="continue-link">
            ← CONTINUE SHOPPING
          </Link>
        </div>

        {/* ORDER SUMMARY */}

        <div className="cart-summary">
          <h2>ORDER SUMMARY</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span className="free-shipping">FREE</span>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
            >
            PROCEED TO CHECKOUT →
          </button>

          <p className="secure-checkout">
            🔒 Secure checkout
          </p>
        </div>
      </div>
    </section>
  );
}

export default Cart;
