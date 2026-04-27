import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <Link to={`/product/${product.id}`} style={styles.detailsBtn}>
        View Details
      </Link>
      <button onClick={() => addToCart(product)} style={styles.cartBtn}>
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1rem",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
  },
  image: { width: "100%", height: "200px", objectFit: "cover" },
  detailsBtn: {
    display: "inline-block",
    margin: "0.5rem",
    color: "#3498db",
    textDecoration: "none",
  },
  cartBtn: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default ProductCard;