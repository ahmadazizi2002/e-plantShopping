import { useDispatch, useSelector } from "react-redux";
import Header from "./Header.jsx";
import plantData from "../data.js";
import { addItem } from "../redux/CartSlice.jsx";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const categories = [...new Set(plantData.map((plant) => plant.category))];

  const isProductAdded = (id) => cartItems.some((item) => item.id === id);

  return (
    <>
      <Header />
      <main className="page-container">
        <h1 className="page-title">Our Houseplants</h1>
        <p className="page-subtitle">Choose your favorites and build your green corner.</p>

        {categories.map((category) => (
          <section key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="product-grid">
              {plantData
                .filter((plant) => plant.category === category)
                .map((plant) => {
                  const added = isProductAdded(plant.id);
                  return (
                    <article key={plant.id} className="product-card">
                      <img src={plant.image} alt={plant.name} className="product-image" />
                      <div className="product-info">
                        <h3>{plant.name}</h3>
                        <p className="price">${plant.price.toFixed(2)}</p>
                        <button
                          className="add-cart-btn"
                          disabled={added}
                          onClick={() => dispatch(addItem(plant))}
                        >
                          {added ? "Added to Cart" : "Add to Cart"}
                        </button>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

export default ProductList;
