import ProductCard from "../components/ProductCard";

function Home({ products, addToCart }) {
  const featured = products.slice(0, 6);

  return (
    <div>
      <div style={styles.hero}>
        <h1>Welcome to TechShop</h1>
        <p>Best products at best prices</p>
      </div>
      <h2 style={styles.title}>Featured Products</h2>
      <div style={styles.grid}>
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "3rem",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
  },
  title: { textAlign: "center", margin: "2rem 0" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "1.5rem",
    padding: "0 2rem 2rem 2rem",
  },
};

export default Home;