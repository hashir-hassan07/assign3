import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../state/productsSlice.js";
import { addCartItem } from "../state/cartSlice.js";
import { formatPrice } from "../api.js";

export default function Home() {
  const dispatch = useDispatch();
  const { rows, status } = useSelector((state) => state.products);
  const isLoggedIn = useSelector((state) => Boolean(state.auth.token));

  useEffect(() => {
    dispatch(fetchProducts({ page: 1, pageSize: 3, sortBy: "id", sortOrder: "asc" }));
  }, [dispatch]);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A slower kind of shopping</p>
          <h1>Less, but<br /><em>better.</em></h1>
          <p className="hero-description">Useful things for everyday life, thoughtfully sourced and made to stay with you.</p>
          <Link className="button button-dark" to="/products">Find your everyday <ArrowRight size={16} /></Link>
          <a className="scroll-cue" href="#featured"><ArrowDown size={14} /> A few favorites</a>
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=85" alt="Warm, sunlit still life of considered home objects" />
          <div className="image-note"><span>01 / 04</span><span>Objects for the everyday</span></div>
        </div>
        <span className="hero-index">EST. MMXXIV · MADE FOR LIVING</span>
      </section>

      <section className="intro-band">
        <p>Not more stuff.<br />Just <em>the right things.</em></p>
        <span>Well-made essentials, chosen with care. Better materials, fewer compromises, and a bit more meaning in the things we use every day.</span>
        <Link to="/about" aria-label="Read our story"><ArrowRight size={20} /></Link>
      </section>

      <section className="featured-section" id="featured">
        <div className="section-heading">
          <div><p className="eyebrow">THE GOOD STUFF</p><h2>A few favorites</h2></div>
          <Link className="underlined-link" to="/products">Shop all objects <ArrowRight size={15} /></Link>
        </div>
        <div className="featured-grid">
          {status === "loading" && rows.length === 0 ? <p className="muted">Finding the good stuff…</p> : rows.map((product, index) => (
            <article className="product-card" key={product.id}>
              <Link className="product-image" to="/products">
                <img src={product.image_url} alt={product.name} loading="lazy" />
                <span className="product-number">0{index + 1}</span>
              </Link>
              <div className="product-meta">
                <div><h3>{product.name}</h3><span>{product.category_name}</span></div>
                <span className="price">{formatPrice(product.price)}</span>
              </div>
              <button
                className="add-link"
                onClick={() => isLoggedIn ? dispatch(addCartItem({ productId: product.id })) : (window.location.href = "/login")}
              >Add to bag <ArrowRight size={14} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="quote-band">
        <span className="quote-mark">“</span>
        <p>Buy less, choose well,<br /><em>make it last.</em></p>
        <span className="quote-credit">— OUR LITTLE REMINDER</span>
      </section>
    </>
  );
}
