import { Link } from "react-router-dom";

function Cart() {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <p>Cart items will appear here.</p>
      <Link to="/place-order" className="btn">Proceed to Checkout</Link>
    </div>
  );
}

export default Cart;
