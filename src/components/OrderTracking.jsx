
import { useEffect, useState } from "react";

const statuses = ["Processing", "Shipped", "Delivered"];

function OrderTracking({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const updateOrders = () => {
      const savedOrders = JSON.parse(
        localStorage.getItem("caspianOrders") || "[]"
      );

      const updatedOrders = savedOrders.map((order) => {
        const createdTime = new Date(order.createdAt).getTime();
        const elapsed = Date.now() - createdTime;

        let status = "Processing";

        if (elapsed >= 20000) {
          status = "Delivered";
        } else if (elapsed >= 10000) {
          status = "Shipped";
        }

        const history = [...order.history];

        if (
          elapsed >= 10000 &&
          !history.some((item) => item.status === "Shipped")
        ) {
          history.push({
            status: "Shipped",
            date: new Date(createdTime + 10000).toISOString()
          });
        }

        if (
          elapsed >= 20000 &&
          !history.some((item) => item.status === "Delivered")
        ) {
          history.push({
            status: "Delivered",
            date: new Date(createdTime + 20000).toISOString()
          });
        }

        return {
          ...order,
          status,
          history
        };
      });

      localStorage.setItem(
        "caspianOrders",
        JSON.stringify(updatedOrders)
      );

      setOrders(updatedOrders);
    };

    updateOrders();

    const interval = setInterval(updateOrders, 1000);

    return () => clearInterval(interval);
  }, []);

  const selectedOrder = orders.find(
    (order) => order.id === selectedId
  );

  const handleSearch = (event) => {
    event.preventDefault();

    const foundOrder = orders.find(
      (order) =>
        order.id.toUpperCase() ===
        searchId.trim().toUpperCase()
    );

    if (foundOrder) {
      setSelectedId(foundOrder.id);
      setError("");
    } else {
      setSelectedId("");
      setError("Order not found. Please check your Order ID.");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-GB");
  };

  return (
    <section className="tracking-page">
      <button
        className="tracking-back"
        onClick={onBack}
      >
        ← Back to Home
      </button>

      <div className="tracking-heading">
        <p>CASPIAN COFFEE</p>
        <h1>Order Tracking</h1>
        <span>Track your order from preparation to delivery.</span>
      </div>

      <form
        className="tracking-search"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Enter your Order ID"
          value={searchId}
          onChange={(event) => {
            setSearchId(event.target.value);
            setError("");
          }}
        />

        <button type="submit">
          Track Order
        </button>
      </form>

      {error && (
        <p className="tracking-error">{error}</p>
      )}

      {selectedOrder && (
        <div className="tracking-card">
          <div className="tracking-card-header">
            <div>
              <h2>Order #{selectedOrder.id}</h2>
              <p>
                {formatDate(selectedOrder.createdAt)}
              </p>
            </div>

            <span
              className={`tracking-status ${selectedOrder.status.toLowerCase()}`}
            >
              {selectedOrder.status}
            </span>
          </div>

          <h3>Order Details</h3>

          <div className="tracking-products">
            {selectedOrder.products.map((product, index) => (
              <div
                className="tracking-product"
                key={index}
              >
                <div>
                  <strong>{product.name}</strong>
                  <p>Quantity: {product.quantity}</p>
                </div>

                <span>
                  {(
                    Number(
                      String(product.price).replace(/\D/g, "")
                    ) * product.quantity
                  ).toLocaleString()} ₸
                </span>
              </div>
            ))}
          </div>

          <div className="tracking-total">
            <strong>Total</strong>
            <strong>
              {selectedOrder.total.toLocaleString()} ₸
            </strong>
          </div>

          <h3>Delivery Timeline</h3>

          <div className="tracking-timeline">
            {statuses.map((status, index) => {
              const currentIndex = statuses.indexOf(
                selectedOrder.status
              );

              const completed = index < currentIndex;
              const active = index === currentIndex;

              return (
                <div
                  key={status}
                  className={`tracking-step ${
                    completed
                      ? "completed"
                      : active
                      ? "active"
                      : "pending"
                  }`}
                >
                  <div className="tracking-step-circle">
                    {completed ? "✓" : index + 1}
                  </div>

                  <strong>{status}</strong>

                  <small>
                    {completed
                      ? "Completed"
                      : active
                      ? "Current status"
                      : "Pending"}
                  </small>
                </div>
              );
            })}
          </div>

          <h3>Status History</h3>

          <div className="tracking-history">
            {[...selectedOrder.history]
              .reverse()
              .map((item, index) => (
                <div
                  className="tracking-history-item"
                  key={index}
                >
                  <div className="tracking-history-dot" />

                  <div>
                    <strong>{item.status}</strong>
                    <p>{formatDate(item.date)}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      <div className="tracking-card">
        <h2>Order History</h2>

        {orders.length === 0 ? (
          <p>You have no orders yet.</p>
        ) : (
          [...orders].reverse().map((order) => (
            <button
              type="button"
              key={order.id}
              className="tracking-order-item"
              onClick={() => {
                setSelectedId(order.id);
                setSearchId(order.id);
                setError("");
              }}
            >
              <div>
                <strong>Order #{order.id}</strong>
                <p>{formatDate(order.createdAt)}</p>
              </div>

              <div>
                <strong>
                  {order.total.toLocaleString()} ₸
                </strong>

                <span
                  className={`tracking-status ${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>
              </div>
            </button>
          ))
        )}
      </div>
    </section>
  );
}

export default OrderTracking;
