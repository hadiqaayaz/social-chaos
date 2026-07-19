import "./Footer.css";

const footerLinks = [
  {
    heading: "studio",
    links: [
      { label: "about us", href: "#about" },
      { label: "services", href: "#services" },
      { label: "contact", href: "#contact" },
    ],
  },
  {
    heading: "services",
    links: [
      { label: "brand strategy & identity", href: "#services" },
      { label: "social media management", href: "#services" },
      { label: "video production & motion", href: "#services" },
      { label: "campaign activations", href: "#services" },
    ],
  },
];

const socials = [
  { label: "instagram", href: "#", icon: "📸" },
  { label: "linkedin", href: "#", icon: "💼" },
  { label: "twitter / x", href: "#", icon: "✦" },
];

export default function Footer() {
  return (
    <footer className="ft-footer">
      <div className="ft-inner">
        <div className="ft-top">
          <div className="ft-brand-col">
            <div className="ft-logo">
              Social Chaos<span className="ft-accent">.</span>
            </div>
            <p className="ft-tagline">
              An independent creative studio — brand, social, and campaign
              work, strategy through to final cut.
            </p>

            <div className="ft-info">
              <div className="ft-info-item">
                <span>📞</span>
                <span>+1 (415) 555-0142</span>
              </div>
              <div className="ft-info-item">
                <span>📍</span>
                <span>San Francisco, CA</span>
              </div>
              <div className="ft-info-item">
                <span>✉️</span>
                <span>hello@socialchaos.studio</span>
              </div>
            </div>
          </div>

          <div className="ft-links">
            {footerLinks.map((col) => (
              <div className="ft-link-col" key={col.heading}>
                <div className="ft-link-heading">{col.heading}</div>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="ft-cta-col">
            <div className="ft-link-heading">let&apos;s talk</div>
            <p className="ft-cta-text">
              Got a project in mind? We&apos;d love to hear about it.
            </p>
            <a href="#contact" className="ft-cta-btn">
              book a consultation →
            </a>

            <div className="ft-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="ft-social"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} Social Chaos. all rights reserved.</span>
          <div className="ft-bottom-links">
            <a href="#privacy">privacy policy</a>
            <a href="#terms">terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
