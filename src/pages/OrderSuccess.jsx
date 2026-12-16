import { useLocation, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order;

  if (!order) {
    return (
      <div className="order-success">
        <h2>Order details unavailable</h2>
        <button onClick={() => navigate("/user-account")}>
          My Account
        </button>
      </div>
    );
  }

  return (
    <section className="order-success">
      <div className="success-card">
        <h1>ORDER PLACED!</h1>

        <p>Your JerseyZone order has been placed successfully.</p>

        <h3>Order ID</h3>
        <p>{order._id}</p>

        <h2>₹{order.totalAmount}</h2>

        <p>Payment: {order.paymentStatus}</p>
        <p>Delivery: {order.deliveryStatus}</p>

        <button onClick={() => navigate("/user-account")}>
          VIEW MY ACCOUNT
        </button>

        <button onClick={() => navigate("/shop")}>
          CONTINUE SHOPPING
        </button>
      </div>
    </section>
  );
}

export default OrderSuccess;