import { ArrowRight, PackageCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { apiRequest, formatPrice } from "../api.js";

export default function Orders() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/orders").then((data) => {
      if (active) setOrders(data.orders);
    }).catch((requestError) => {
      if (active) setError(requestError.message);
    });
    return () => { active = false; };
  }, []);

  return (
    <section className="content-page orders-page">
      {location.state?.placed && <div className="success-banner"><PackageCheck size={18} /> Your order is in. Thanks for choosing thoughtfully.</div>}
      <p className="eyebrow">A LITTLE PAPER TRAIL</p>
      <h1>Your orders<span>.</span></h1>
      {error && <p className="inline-error" role="alert">{error}</p>}
      {!error && orders.length === 0 ? <div className="empty-state"><p>No orders just yet. Every good thing starts somewhere.</p><Link className="button button-dark" to="/products">Explore the collection <ArrowRight size={15} /></Link></div> : (
        <div className="order-list">{orders.map((order) => (
          <article className="order-card" key={order.id}>
            <div><span className="order-number">ORDER NO. {String(order.id).padStart(5, "0")}</span><h2>{new Date(order.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</h2></div>
            <span className="order-status">{order.status}</span><strong>{formatPrice(order.total)}</strong>
            <div className="order-products">{order.items.map((item) => <span key={item.product_id}>{item.quantity} × {item.name}</span>)}</div>
          </article>
        ))}</div>
      )}
    </section>
  );
}
