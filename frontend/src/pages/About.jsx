import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="content-page about-page">
      <p className="eyebrow">A NOTE FROM US</p>
      <h1>Good things<br /><em>take thought.</em></h1>
      <div className="about-layout">
        <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" alt="A calm, light-filled home" />
        <div>
          <h2>Fewer things.<br />More feeling.</h2>
          <p>Common Goods started with a simple question: what if the everyday things we bring home were made with a little more care?</p>
          <p>We look for honest materials, thoughtful makers, and objects that get better with use. No endless newness. Just pieces worth keeping around.</p>
          <Link className="underlined-link" to="/products">Explore the collection <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>
  );
}
