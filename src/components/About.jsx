function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-picture">
        <img src="/tequiero.webp" alt="Caspian Coffee" />
      </div>

      <div className="about-content">
        <p className="small-title">ABOUT US</p>

        <h2>
          The Caspian atmosphere
          <br />
          in every cup
        </h2>

        <p>
          Caspian Coffee is a cozy place that combines great coffee
          with a relaxing seaside atmosphere.
        </p>

        <p>
          Here you can enjoy aromatic coffee, warm sunshine,
          and the summer mood of the Caspian coast.
        </p>

        <div className="features">
          <div>
            <span>☀</span>
            <p>Warm Atmosphere</p>
          </div>

          <div>
            <span>☕</span>
            <p>Quality Coffee</p>
          </div>

          <div>
            <span>🌊</span>
            <p>Seaside Mood</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;