import { ArrowRight, Package, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  const count = useSelector((state) => state.cart.items.length);
  return (
    <section className="content-page dashboard-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h1>A good day,<br /><em>{user?.name?.split(" ")[0] || "friend"}.</em></h1>
      <p className="dashboard-lead">A little home for the things you’ve found and the orders on their way.</p>
      <div className="dashboard-links">
        <Link to="/orders"><span className="dashboard-icon"><Package size={19} /></span><span><strong>Your orders</strong><small>See what’s on its way</small></span><ArrowRight size={16} /></Link>
        <Link to="/cart"><span className="dashboard-icon"><ShoppingBag size={19} /></span><span><strong>Your bag</strong><small>{count} {count === 1 ? "thing" : "things"} waiting for you</small></span><ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
