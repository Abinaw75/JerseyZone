import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import API from "../api/axios";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const orderData = {
        items: cartItems.map((item) => ({
          id: item.id,
          size: item.size,
          quantity: item.quantity,
        })),
        shippingAddress: address,
      };

      const response = await API.post("/orders", orderData);

      clearCart();

      navigate("/order-success", {
        state: { order: response.data.order },
      });
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/shop")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-header">
          <p>JERSEYZONE CHECKOUT</p>
          <h1>DELIVERY <span>DETAILS</span></h1>
        </div>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handlePlaceOrder}>
            <h2>Shipping Information</h2>

            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={address.fullName}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={address.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit phone number"
              required
            />

            <label>Address</label>
            <textarea
              name="address"
              value={address.address}
              onChange={handleChange}
              required
            />

            <label>City</label>
            <input
              type="text"
              name="city"
              value={address.city}
              onChange={handleChange}
              required
            />

            <label>State</label>
            <input
              type="text"
              name="state"
              value={address.state}
              onChange={handleChange}
              required
            />

            <label>Postal Code</label>
            <input
              type="text"
              name="postalCode"
              value={address.postalCode}
              onChange={handleChange}
              pattern="[0-9]{6}"
              title="Enter a valid 6-digit postal code"
              required
            />

            {error && <p className="checkout-error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>
          </form>

          <div className="checkout-summary">
            <h2>YOUR ORDER</h2>

            {cartItems.map((item) => (
              <div
                className="checkout-item"
                key={`${item.id}-${item.size}`}
              >
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <p>Size: {item.size}</p>
                  <p>Quantity: {item.quantity}</p>
                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>
                </div>
              </div>
            ))}

            <div className="checkout-total">
              <span>Total Amount</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <p>Payment Method: Cash on Delivery</p>
            <p>Shipping: FREE</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;