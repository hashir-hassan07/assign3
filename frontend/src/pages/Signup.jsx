import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { signup } from "../state/authSlice.js";
import { fetchCart } from "../state/cartSlice.js";

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, status, error } = useSelector((state) => state.auth);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");

  if (token) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    if (password !== confirmPassword) {
      setFormError("Your passwords do not match.");
      return;
    }
    setFormError("");
    const result = await dispatch(signup({ name, email, password }));
    if (signup.fulfilled.match(result)) {
      dispatch(fetchCart());
      navigate("/dashboard", { replace: true });
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <p className="eyebrow">A GOOD PLACE TO START</p>
        <h1>Make it yours<span>.</span></h1>
        <p className="login-lead">Create an account to save your bag and keep track of orders.</p>
        <form onSubmit={handleSubmit}>
          <label>Your name<input type="text" autoComplete="name" required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="Alex Morgan" /></label>
          <label>Email address<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
          <label>Password<input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" /></label>
          <label>Confirm password<input type="password" autoComplete="new-password" required minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Enter your password again" /></label>
          {(formError || error) && <p className="inline-error" role="alert">{formError || error}</p>}
          <button className="button button-dark login-submit" disabled={status === "loading"}>{status === "loading" ? "Creating your account…" : <>Create account <ArrowRight size={15} /></>}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        <Link className="login-back" to="/products">Browse without an account</Link>
      </div>
    </section>
  );
}
