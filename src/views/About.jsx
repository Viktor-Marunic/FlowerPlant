import "./About.css";

function About() {
  return (
    <div className="about-page">
      <h1>About FlowerPlant</h1>
      <p className="about-intro">
        We're a community of plant lovers helping everyone discover the joy of
        nurturing greenery.
      </p>

      <div className="about-features">
        <div className="feature">
          <h3>Grow Together</h3>
          <p>Share your plant journey with fellow enthusiasts.</p>
        </div>
        <div className="feature">
          <h3>Learn</h3>
          <p>Access care guides for all skill levels.</p>
        </div>
        <div className="feature">
          <h3>Track</h3>
          <p>Keep a personal collection of your plants.</p>
        </div>
      </div>
    </div>
  );
}

export default About;
