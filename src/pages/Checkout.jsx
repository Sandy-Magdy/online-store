import { useState } from "react";

function Checkout({ cart, clearCart }) {
  const [formData, setFormData] = useState({ name: "", email: "", address: "" });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.address) {
      setOrderPlaced(true);
      clearCart();
    } else {
      alert("Please fill all fields");
    }
  };

  if (orderPlaced) {
    return <h2 style={styles.success}>Order Placed Successfully!</h2>;
  }

  return (
    <div style={styles.container}>
      <h2>Checkout</h2>
      <div style={styles.summary}>
        <h3>Order Summary</h3>
        <p>Total Items: {cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
        <p>Total Amount: ${total}</p>
      </div>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="address"
          placeholder="Shipping Address"
          value={formData.address}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.submitBtn}>
          Place Order
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: "500px", margin: "2rem auto", padding: "2rem" },
  summary: { backgroundColor: "#f9f9f9", padding: "1rem", borderRadius: "8px", marginBottom: "2rem" },
  form: { display: "flex", flexDirection: "column", gap: "1rem" },
  input: { padding: "0.5rem", fontSize: "1rem", border: "1px solid #ddd", borderRadius: "4px" },
  submitBtn: {
    backgroundColor: "#27ae60",
    color: "white",
    padding: "0.7rem",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  success: { textAlign: "center", color: "#27ae60", marginTop: "3rem" },
};

export default Checkout;