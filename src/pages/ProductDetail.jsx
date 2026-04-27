import { useParams, useNavigate } from "react-router-dom";

function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <div style={styles.info}>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <h2>${product.price}</h2>
        <button onClick={() => addToCart(product)} style={styles.cartBtn}>
          Add to Cart
        </button>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          Go Back
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", gap: "2rem", padding: "2rem", flexWrap: "wrap" },
  image: { width: "400px", borderRadius: "8px" },
  info: { flex: 1 },
  cartBtn: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "0.7rem 1.5rem",
    borderRadius: "4px",
    cursor: "pointer",
    marginRight: "1rem",
  },
  backBtn: {
    backgroundColor: "#95a5a6",
    color: "white",
    border: "none",
    padding: "0.7rem 1.5rem",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default ProductDetail;