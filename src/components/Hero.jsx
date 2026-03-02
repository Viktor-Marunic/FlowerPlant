import "./Hero.css";

function Hero({ plantCount = 21 }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Welcome to FlowerPlant</h1>
        <p>
          Discover the art of plant care with our comprehensive guides and tips.
          Join our growing community of plant enthusiasts and share your own
          botanical treasures with fellow green thumbs!
        </p>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-number">{plantCount}+</span>
            <span className="hero-stat-label">Plant Species</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">100%</span>
            <span className="hero-stat-label">Care Tips</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">24/7</span>
            <span className="hero-stat-label">Community</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
