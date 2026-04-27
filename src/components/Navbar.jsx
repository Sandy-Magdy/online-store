import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>TechShop</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/products" style={styles.link}>Products</Link>
        <Link to="/cart" style={styles.link}>Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#2c3e50",
    color: "white",
  },
  logo: { margin: 0 },
  links: { display: "flex", gap: "1.5rem" },
  link: { color: "white", textDecoration: "none", fontSize: "1.1rem" },
};

export default Navbar;