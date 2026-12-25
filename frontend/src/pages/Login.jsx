import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { login } from "../state/authSlice.js";
import { fetchCart } from "../state/cartSlice.js";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { token, status, error } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  if (token) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      dispatch(fetchCart());
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Come on in<span>.</span></h1>
        <p className="login-lead">Sign in to pick up where you left off.</p>
        <form onSubmit={handleSubmit}>
          <label>Email address<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
          <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your password" /></label>
          {error && <p className="inline-error" role="alert">{error}</p>}
          <button className="button button-dark login-submit" disabled={status === "loading"}>{status === "loading" ? "Signing you in…" : <>Sign in <ArrowRight size={15} /></>}</button>
        </form>
        <div className="demo-note"><Check size={15} /> Just looking? Try the demo account:<br /><code>hello@example.com</code> / <code>shop1234</code></div>
        <p className="auth-switch">New here? <Link to="/signup">Create an account</Link></p>
        <Link className="login-back" to="/products">Browse without an account</Link>
      </div>
    </section>
  );
}
