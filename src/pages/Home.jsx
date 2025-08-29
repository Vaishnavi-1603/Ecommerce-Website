import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h2>Welcome to MyShop</h2>
      <p>Find the best products at unbeatable prices.</p>
      <Link to="/products" className="btn">Shop Now</Link>
    </div>
  );
}

export default Home;
