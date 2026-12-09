function Hero() {
  return (
    <section className="hero" id="home">
      <div className="sun">☀</div>
      <div className="seagull">⌁ ︵ 〰</div>

      <div className="hero-content">
        <p className="welcome">COFFEE BY THE CASPIAN SEA</p>

        <h1>
          Start your day,
          <br />
          <span>with great coffee</span>
        </h1>

        <p className="hero-text">
          Sea breeze, warm sunshine, and your favorite coffee.
          Every day starts differently at Caspian Coffee.
        </p>

        <a href="#menu" className="main-button">
          View Menu
        </a>
      </div>

      <div className="wave wave-one"></div>
      <div className="wave wave-two"></div>

      <div className="sand">
        <span>✦</span>
        <span>•</span>
        <span>✧</span>
      </div>
    </section>
  );
}

export default Hero;