import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList.jsx";
import CartItem from "./components/CartItem.jsx";
import AboutUs from "./components/AboutUs.jsx";

function LandingPage() {
  return (
    <main className="landing-page">
      <div className="landing-overlay">
        <section className="landing-content">
          <h1>Paradise Nursery</h1>
          <p className="tagline">Bring nature home, one plant at a time.</p>
          <AboutUs />
          <Link to="/plants" className="get-started-btn">
            Get Started
          </Link>
        </section>
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/plants" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
