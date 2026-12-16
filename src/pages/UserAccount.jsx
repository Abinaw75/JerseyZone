
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function UserAccount() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [orderError, setOrderError] = useState("");

  // Fetch profile and order history
  useEffect(() => {
    const fetchAccountData = async () => {
      try {
        const response = await API.get("/users/profile");

        setProfile({
          name: response.data.user.name || "",
          email: response.data.user.email || "",
          phone: response.data.user.phone || "",
        });
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load profile"
        );
      } finally {
        setLoading(false);
      }

      try {
        const response = await API.get("/orders/my-orders");
        setOrders(response.data.orders || []);
      } catch (error) {
        setOrderError(
          error.response?.data?.message ||
          "Unable to load order history"
        );
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchAccountData();
  }, []);

  // Handle profile input changes
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // Update customer profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await API.put("/users/profile", {
        name: profile.name,
        phone: profile.phone,
      });

      setProfile((prev) => ({
        ...prev,
        ...response.data.user,
      }));

      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          name: response.data.user.name,
          email: response.data.user.email,
        })
      );

      window.dispatchEvent(new Event("userAuthChanged"));

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Profile update failed"
      );
    } finally {
      setSaving(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");

    window.dispatchEvent(new Event("userAuthChanged"));
    navigate("/user-login");
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return <p>Loading your account...</p>;
  }

  return (
    <section className="user-account">
      <div className="account-header">
        <p className="section-tag">JERSEYZONE CUSTOMER AREA</p>
        <h1>MY ACCOUNT</h1>
        <p>Manage your profile and track your orders.</p>
      </div>

      {/* PROFILE SECTION */}
      <div className="account-profile">
        <h2>Personal Information</h2>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            value={profile.email}
            disabled
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
          />

          <button type="submit" disabled={saving}>
            {saving ? "SAVING..." : "SAVE CHANGES"}
          </button>
        </form>

        {message && <p className="account-message">{message}</p>}
      </div>

      {/* ORDER HISTORY */}
      <div className="order-history">
        <div className="order-history-header">
          <div>
            <p className="section-tag">YOUR PURCHASES</p>
            <h2>ORDER HISTORY</h2>
          </div>

          <span>{orders.length} Orders</span>
        </div>

        {ordersLoading ? (
          <p>Loading your orders...</p>
        ) : orderError ? (
          <p className="account-error">{orderError}</p>
        ) : orders.length === 0 ? (
          <div className="empty-orders">
            <h3>No Orders Yet</h3>
            <p>
              You haven't purchased any jerseys yet.
              Your orders will appear here.
            </p>

            <button onClick={() => navigate("/shop")}>
              EXPLORE JERSEYS
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order._id}>
                <div className="order-card-header">
                  <div>
                    <p>ORDER ID</p>
                    <strong>{order._id}</strong>
                  </div>

                  <div>
                    <p>ORDER DATE</p>
                    <strong>{formatDate(order.createdAt)}</strong>
                  </div>
                </div>

                <div className="order-products">
                  {order.items.map((item, index) => (
                    <div
                      className="order-product"
                      key={`${item.product}-${index}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="order-product-info">
                        <h4>{item.name}</h4>
                        <p>Size: {item.size}</p>
                        <p>Quantity: {item.quantity}</p>
                        <strong>
                          ₹{item.price * item.quantity}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-card-footer">
                  <div className="order-status-group">
                    <p>PAYMENT</p>
                    <span
                      className={`status-badge ${order.paymentStatus?.toLowerCase()}`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>

                  <div className="order-status-group">
                    <p>DELIVERY</p>
                    <span
                      className={`status-badge ${order.deliveryStatus?.toLowerCase().replaceAll(" ", "-")}`}
                    >
                      {order.deliveryStatus}
                    </span>
                  </div>

                  <div className="order-total">
                    <p>TOTAL AMOUNT</p>
                    <strong>₹{order.totalAmount}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ACCOUNT ACTIONS */}
      <div className="account-actions">
        <button onClick={() => navigate("/shop")}>
          CONTINUE SHOPPING
        </button>

        <button className="logout-btn" onClick={handleLogout}>
          LOGOUT
        </button>
      </div>
    </section>
  );
}

export default UserAccount;
