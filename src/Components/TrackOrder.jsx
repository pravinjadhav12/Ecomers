import React, { useState } from "react";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [orderStatus, setOrderStatus] = useState(null);

  const handleTrack = () => {
    // Fake order data (for demo)
    if (orderId === "ORD123") {
      setOrderStatus({
        status: "Shipped",
        date: "18 Feb 2026",
        trackingNumber: "TRK56789"
      });
    } else {
      setOrderStatus("notfound");
    }
  };

  return (
    <div className="track-container">
      <h2>Track Your Order</h2>

      <input
        type="text"
        placeholder="Enter Order ID"
        value={orderId}
        onChange={(e) => setOrderId(e.target.value)}
      />

      <button onClick={handleTrack}>Track Order</button>

      {orderStatus && orderStatus !== "notfound" && (
        <div className="order-result">
          <p><strong>Status:</strong> {orderStatus.status}</p>
          <p><strong>Estimated Delivery:</strong> {orderStatus.date}</p>
          <p><strong>Tracking Number:</strong> {orderStatus.trackingNumber}</p>
        </div>
      )}

      {orderStatus === "notfound" && (
        <p className="error">Order not found!</p>
      )}
    </div>
  );
};

export default TrackOrder;
