import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">
          <span className="green-dot"></span>
          THE ULTIMATE FOOTBALL STORE
        </p>

        <h1>
          WEAR YOUR
          <br />
          <span>PASSION.</span>
        </h1>

        <p className="hero-description">
          Represent your club. Celebrate your legends.
          Discover premium football jerseys built for
          true fans.
        </p>

        <Link to="/shop" className="shop-btn">
          SHOP COLLECTION
          <ArrowUpRight size={20} />
        </Link>

        <div className="hero-stats">
          <div>
            <h3>100+</h3>
            <p>JERSEY STYLES</p>
          </div>

          <div>
            <h3>30+</h3>
            <p>FOOTBALL CLUBS</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>ONLINE STORE</p>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <div className="hero-image-overlay"></div>
        <div className="hero-image-text">
          <span>NEW COLLECTION</span>
          <h2>GAME<br />ON.</h2>
        </div>
      </div>
    </section>
  );
}

export default Hero;