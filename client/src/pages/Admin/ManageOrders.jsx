import React, { useState } from "react";
import styles from "./Admin.module.css"; // Shared styles for admin pages

const ManageOrders = () => {
  const [orders, setOrders] = useState([
    {
      id: "ORD001",
      customer: "John Doe",
      date: "2023-10-26",
      total: 2500.0,
      status: "pending",
      paymentMethod: "telebirr",
      paymentDetails: "0912345678",
      shippingAddress: "Addis Ababa, Bole, H.No. 123",
      items: [
        {
          name: "Traditional Kemis",
          quantity: 1,
          price: 1200,
          sizes: "S:40cm,W:70cm",
        },
      ],
    },
    {
      id: "ORD002",
      customer: "Jane Smith",
      date: "2023-10-25",
      total: 1500.0,
      status: "processing",
      paymentMethod: "bank_transfer",
      paymentDetails: "TXN123456789",
      shippingAddress: "Adama, Kebele 05, H.No. 45",
      items: [
        {
          name: "Modern Habesha Dress",
          quantity: 1,
          price: 1500,
          sizes: "S:38cm,B:90cm",
        },
      ],
    },
  ]);

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    alert(`Order ${orderId} status updated to ${newStatus}`);
    // In a real app: send update request to backend
  };

  return (
    <div className={styles.adminPage}>
      <h1>Manage Orders</h1>

      <section className={styles.adminSection}>
        <h2>All Orders</h2>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Payment Method</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>ETB {order.total.toFixed(2)}</td>
                <td>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleUpdateOrderStatus(order.id, e.target.value)
                    }
                    className={`${styles.statusSelect} ${styles[order.status]}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td>{order.paymentMethod}</td>
                <td>
                  <button
                    className={styles.actionButton}
                    onClick={() =>
                      alert(
                        `Details for ${order.id}:\nAddress: ${
                          order.shippingAddress
                        }\nPayment: ${
                          order.paymentDetails
                        }\nItems: ${order.items
                          .map((i) => `${i.name} (x${i.quantity}) - ${i.sizes}`)
                          .join(", ")}`
                      )
                    }
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default ManageOrders;
