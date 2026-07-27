import "./HeroBanner.css";

function HeroBanner() {
  return (
    <div className="hero-banner">

      <div className="hero-overlay">

        <h1>🌍 Explore the World with TripVault</h1>

        <p>
          Save your travel memories, upload beautiful photos,
          and relive every adventure.
        </p>

        <a href="/create-trip" className="hero-btn">
          Start Exploring ✈️
        </a>

      </div>

    </div>
  );
}

export default HeroBanner;