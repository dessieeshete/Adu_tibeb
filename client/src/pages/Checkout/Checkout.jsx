import React, { useState } from "react";
import styles from "./Checkout.module.css";

const Checkout = () => {
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "Ethiopia",
  });
  const [paymentMethod, setPaymentMethod] = useState("");
  const [telebirrPhone, setTelebirrPhone] = useState("");
  const [bankDetails, setBankDetails] = useState(""); // Could be transaction ID or bank name

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Here you would send the order details to your backend
    console.log("Order placed!", {
      shippingAddress,
      paymentMethod,
      telebirrPhone,
      bankDetails,
    });
    alert("Order placed successfully! (This is a placeholder)");
    // Redirect to an order confirmation page
  };

  // Placeholder order summary
  const orderSummary = {
    subtotal: 2700.0,
    shipping: 150.0,
    total: 2850.0,
    items: [
      { name: "Traditional Kemis", quantity: 1, price: 1200 },
      { name: "Modern Habesha Dress", quantity: 2, price: 1500 },
    ],
  };

  return (
    <div className={styles.checkoutPage}>
      <h1>Checkout</h1>
      <form onSubmit={handlePlaceOrder} className={styles.checkoutForm}>
        <section className={styles.section}>
          <h2>1. Shipping Address</h2>
          <div className={styles.formGroup}>
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={shippingAddress.fullName}
              onChange={handleAddressChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="addressLine1">Address Line 1</label>
            <input
              type="text"
              id="addressLine1"
              name="addressLine1"
              value={shippingAddress.addressLine1}
              onChange={handleAddressChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="addressLine2">Address Line 2 (Optional)</label>
            <input
              type="text"
              id="addressLine2"
              name="addressLine2"
              value={shippingAddress.addressLine2}
              onChange={handleAddressChange}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={shippingAddress.city}
              onChange={handleAddressChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="state">State/Region</label>
            <input
              type="text"
              id="state"
              name="state"
              value={shippingAddress.state}
              onChange={handleAddressChange}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="zipCode">Zip/Postal Code</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={shippingAddress.zipCode}
              onChange={handleAddressChange}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              name="country"
              value={shippingAddress.country}
              readOnly
            />
          </div>
        </section>

        <section className={styles.section}>
          <h2>2. Payment Method</h2>
          <div className={styles.paymentOptions}>
            <div className={styles.paymentOption}>
              <input
                type="radio"
                id="telebirr"
                name="paymentMethod"
                value="telebirr"
                checked={paymentMethod === "telebirr"}
                onChange={() => setPaymentMethod("telebirr")}
              />
              <label htmlFor="telebirr">Telebirr</label>
              {paymentMethod === "telebirr" && (
                <input
                  type="text"
                  placeholder="Telebirr Phone Number"
                  value={telebirrPhone}
                  onChange={(e) => setTelebirrPhone(e.target.value)}
                  className={styles.paymentInput}
                  required
                />
              )}
            </div>
            <div className={styles.paymentOption}>
              <input
                type="radio"
                id="bankTransfer"
                name="paymentMethod"
                value="bank_transfer"
                checked={paymentMethod === "bank_transfer"}
                onChange={() => setPaymentMethod("bank_transfer")}
              />
              <label htmlFor="bankTransfer">Bank Transfer</label>
              {paymentMethod === "bank_transfer" && (
                <div className={styles.bankTransferDetails}>
                  <p>Please transfer the total amount to:</p>
                  <p>
                    <strong>Bank Name:</strong> Abyssinia Bank
                  </p>
                  <p>
                    <strong>Account Name:</strong> Habesha Threads PLC
                  </p>
                  <p>
                    <strong>Account Number:</strong> 1234567890
                  </p>
                  <p>
                    After transfer, enter your transaction ID or sender name
                    below:
                  </p>
                  <input
                    type="text"
                    placeholder="Transaction ID or Sender Name"
                    value={bankDetails}
                    onChange={(e) => setBankDetails(e.target.value)}
                    className={styles.paymentInput}
                    required
                  />
                </div>
              )}
            </div>
            <div className={styles.paymentOption}>
              <input
                type="radio"
                id="other"
                name="paymentMethod"
                value="other"
                checked={paymentMethod === "other"}
                onChange={() => setPaymentMethod("other")}
              />
              <label htmlFor="other">
                Other (e.g., Cash on Delivery if applicable)
              </label>
              {paymentMethod === "other" && (
                <input
                  type="text"
                  placeholder="Specify payment method"
                  value={bankDetails}
                  onChange={(e) => setBankDetails(e.target.value)}
                  className={styles.paymentInput}
                />
              )}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>3. Order Summary</h2>
          <div className={styles.orderSummary}>
            {orderSummary.items.map((item) => (
              <p key={item.name}>
                {item.name} (x{item.quantity}){" "}
                <span>ETB {(item.price * item.quantity).toFixed(2)}</span>
              </p>
            ))}
            <p className={styles.summaryLine}>
              Subtotal: <span>ETB {orderSummary.subtotal.toFixed(2)}</span>
            </p>
            <p className={styles.summaryLine}>
              Shipping: <span>ETB {orderSummary.shipping.toFixed(2)}</span>
            </p>
            <h3 className={styles.totalLine}>
              Total: <span>ETB {orderSummary.total.toFixed(2)}</span>
            </h3>
          </div>
        </section>

        <button type="submit" className={styles.placeOrderButton}>
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;
