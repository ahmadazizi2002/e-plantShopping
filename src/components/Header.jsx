import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className="header">
      <Link to="/" className="logo">Paradise Nursery</Link>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>
        <Link to="/cart" className="cart-link" aria-label="Shopping cart">
          🛒
          <span className="cart-count">{totalQuantity}</span>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
