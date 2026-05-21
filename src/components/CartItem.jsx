import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header.jsx";
import { decreaseQuantity, increaseQuantity, removeItem } from "../redux/CartSlice.jsx";

function CartItem() {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart);

  const handleCheckout = () => {
    alert("Coming Soon");
  };

  return (
    <>
      <Header />
      <main className="page-container">
        <h1 className="page-title">Shopping Cart</h1>

        {items.length === 0 ? (
          <section className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Add some beautiful plants to start your order.</p>
            <Link to="/plants" className="empty-cart-btn">Continue Shopping</Link>
          </section>
        ) : (
          <>
            <section className="cart-summary">
              <h2>Cart Summary</h2>
              <p><strong>Total Plants:</strong> {totalQuantity}</p>
              <p><strong>Total Cart Amount:</strong> ${totalAmount.toFixed(2)}</p>
            </section>

            <section className="cart-list">
              {items.map((item) => (
                <article key={item.id} className="cart-card">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-details">
                    <h3>{item.name}</h3>
                    <p><strong>Unit Price:</strong> ${item.price.toFixed(2)}</p>
                    <p><strong>Quantity:</strong> {item.quantity}</p>
                    <p><strong>Total:</strong> ${(item.price * item.quantity).toFixed(2)}</p>
                    <div className="quantity-controls">
                      <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                    </div>
                  </div>
                  <button className="delete-btn" onClick={() => dispatch(removeItem(item.id))}>
                    Delete
                  </button>
                </article>
              ))}
            </section>

            <div className="cart-actions">
              <Link to="/plants" className="continue-shopping">Continue Shopping</Link>
              <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default CartItem;
