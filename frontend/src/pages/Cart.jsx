import { ArrowLeft, ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { apiRequest, formatPrice } from "../api.js";
import { fetchCart, removeCartItem, updateCartItem } from "../state/cartSlice.js";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total, status, error } = useSelector((state) => state.cart);
  const [checkoutError, setCheckoutError] = useState("");
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => { dispatch(fetchCart()); }, [dispatch]);

  async function checkout() {
    setCheckingOut(true);
    setCheckoutError("");
    try {
      await apiRequest("/orders", { method: "POST" });
      await dispatch(fetchCart()).unwrap();
      navigate("/orders", { state: { placed: true } });
    } catch (requestError) {
      setCheckoutError(requestError.message);
    } finally {
      setCheckingOut(false);
    }
  }

  return (
    <section className="content-page cart-page">
      <p className="eyebrow">YOUR LITTLE COLLECTION</p>
      <h1>The bag<span>.</span></h1>
      {status === "loading" && items.length === 0 ? <p className="muted">Opening your bag…</p> : items.length === 0 ? (
        <div className="empty-state"><p>Your bag is taking a little breather.</p><Link className="button button-dark" to="/products">Find something lovely <ArrowRight size={15} /></Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-row" key={item.product_id}>
                <img src={item.image_url} alt={item.name} />
                <div className="cart-item-details"><h2>{item.name}</h2><span>{item.category_name}</span><button className="remove-button" onClick={() => dispatch(removeCartItem(item.product_id))}><Trash2 size={13} /> Remove</button></div>
                <div className="quantity-control">
                  <button aria-label={`Decrease ${item.name} quantity`} disabled={item.quantity <= 1} onClick={() => dispatch(updateCartItem({ productId: item.product_id, quantity: item.quantity - 1 }))}><Minus size={13} /></button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateCartItem({ productId: item.product_id, quantity: item.quantity + 1 }))}><Plus size={13} /></button>
                </div>
                <span className="cart-line-price">{formatPrice(item.price * item.quantity)}</span>
              </article>
            ))}
            {(error || checkoutError) && <p className="inline-error" role="alert">{checkoutError || error}</p>}
            <Link className="back-to-shop" to="/products"><ArrowLeft size={14} /> Keep looking</Link>
          </div>
          <aside className="order-summary">
            <p className="eyebrow">THE SUMMARY</p>
            <div className="summary-line"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
            <div className="summary-line"><span>Shipping</span><span>{total >= 75 ? "On us" : "Calculated at checkout"}</span></div>
            <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
            <p className="mock-payment-note">Secure checkout · Mock payment</p>
            <button className="button button-dark checkout-button" disabled={checkingOut || !items.length} onClick={checkout}>{checkingOut ? "A moment…" : <>Place your order <ArrowRight size={15} /></>}</button>
          </aside>
        </div>
      )}
    </section>
  );
}
