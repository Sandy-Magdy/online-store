function Cart({ cart, updateQuantity, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return <h2 style={styles.empty}>Your cart is empty</h2>;
  }

  return (
    <div style={styles.container}>
      <h2>Shopping Cart</h2>
      {cart.map((item) => (
        <div key={item.id} style={styles.cartItem}>
          <img src={item.image} alt={item.name} style={styles.image} />
          <div style={styles.details}>
            <h3>{item.name}</h3>
            <p>${item.price}</p>
          </div>
          <div style={styles.quantity}>
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          </div>
          <p style={styles.itemTotal}>${item.price * item.quantity}</p>
          <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>
            Remove
          </button>
        </div>
      ))}
      <div style={styles.total}>
        <h3>Total: ${total}</h3>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "2rem", maxWidth: "800px", margin: "0 auto" },
  empty: { textAlign: "center", marginTop: "3rem" },
  cartItem: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    borderBottom: "1px solid #ddd",
    padding: "1rem 0",
  },
  image: { width: "80px", height: "80px", objectFit: "cover" },
  details: { flex: 1 },
  quantity: { display: "flex", alignItems: "center", gap: "0.5rem" },
  itemTotal: { width: "80px", textAlign: "right" },
  removeBtn: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "0.3rem 0.7rem",
    borderRadius: "4px",
    cursor: "pointer",
  },
  total: { marginTop: "2rem", textAlign: "right", borderTop: "2px solid #ddd", paddingTop: "1rem" },
};

export default Cart;