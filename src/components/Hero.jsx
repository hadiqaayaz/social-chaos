export default function Hero() {
  return (
    <section className="hero">
      <nav className="hero__nav">
        <div className="hero__logo">Social Chaos</div>
        <ul className="hero__links">
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <a className="hero__nav-cta" href="#contact">Start a project</a>
      </nav>

      <div className="hero__stack">
        <div className="hero__card hero__card--blue" aria-hidden="true" />
        <div className="hero__card hero__card--yellow" aria-hidden="true" />

        <span className="hero__star hero__star--red" aria-hidden="true">✦</span>
        <span className="hero__star hero__star--blue" aria-hidden="true">✦</span>

        <article className="hero__card hero__card--front">
          <div className="hero__meta-bar">
            <span>VOL. 01 — NO. 07</span>
            <span className="hero__meta-bar-center">STRATEGY · BRAND · GROWTH</span>
            <span>PAGES 1–12</span>
          </div>

          <h1 className="hero__masthead">Social Chaos</h1>
          <p className="hero__kicker">Extra, extra — the agency of record for brands done blending in</p>

          <div className="hero__rule" />

          <h2 className="hero__headline">
            Make noise.
            <br />
            <span className="hero__headline-accent">Stand out.</span> Get seen.
          </h2>

          <div className="hero__body-row">
            <p className="hero__body">
              We turn quiet brands into headlines: strategy, brand, and
              performance media, built as one team and shipped on a real
              deadline, not a retainer that goes nowhere.
            </p>
            <div className="hero__actions">
              <a className="hero__cta-primary" href="#contact">Start a project</a>
              <a className="hero__cta-secondary" href="#work">
                Read our work <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="hero__footer-row">
            <span>ISSUE PRICE: FREE CONSULT</span>
            <span>PRINTED FRESH EVERY QUARTER</span>
          </div>
        </article>

        <div className="hero__badge">
          <span className="hero__badge-stars">★★★★★</span>
          <span className="hero__badge-rating">4.9</span>
          <span className="hero__badge-label">from 120+ brands</span>
        </div>
      </div>
    </section>
  );
}
