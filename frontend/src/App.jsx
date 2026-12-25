import { lazy, Suspense, useEffect } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { fetchCart } from "./state/cartSlice.js";
import { logout } from "./state/authSlice.js";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Cart from "./pages/Cart.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Orders from "./pages/Orders.jsx";

const About = lazy(() => import("./pages/About.jsx"));

function PrivateRoute({ children }) {
  const token = useSelector((state) => state.auth.token);
  const location = useLocation();
  return token ? children : <Navigate to="/login" replace state={{ from: location }} />;
}

function Layout({ children }) {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  useEffect(() => {
    if (token) dispatch(fetchCart());
  }, [dispatch, token]);

  return (
    <>
      <div className="announcement">GOOD THINGS, MADE TO LAST <span>—</span> FREE SHIPPING OVER $75</div>
      <header className="site-header">
        <Link className="wordmark" to="/">common<span>.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/products">Shop all</Link>
          <Link to="/about">Our story</Link>
        </nav>
        <div className="header-actions">
          {token ? (
            <>
              <Link className="account-link" to="/dashboard">{user?.name || "Account"}</Link>
              <button className="text-button" onClick={() => dispatch(logout())}>Sign out</button>
            </>
          ) : <Link className="account-link" to="/login">Sign in</Link>}
          <Link className="bag-link" to="/cart" aria-label={`Shopping bag, ${cartCount} items`}>
            <ShoppingBag size={18} strokeWidth={1.7} /><span>Bag</span><span className="bag-count">{cartCount}</span>
          </Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <Link className="wordmark footer-mark" to="/">common<span>.</span></Link>
        <p>Everyday objects. A little more considered.</p>
        <Link to="/about">A note from us <ArrowRight size={14} /></Link>
        <small>© 2025 Common Goods Co.</small>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<div className="page-loading">One moment…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
          <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
