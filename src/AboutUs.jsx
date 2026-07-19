import "./AboutUs.css";
import camera from "./assets/camera.jpg";
import phoneCall from "./assets/phone-call.jpg";
import laptopReview from "./assets/laptop-review.jpg";
import betweenMeetings from "./assets/between-meetings.jpg";

function IconWho() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M3.5 19c.6-3 2.7-4.6 5.5-4.6s4.9 1.6 5.5 4.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M15.2 5.2c1.5.3 2.6 1.6 2.6 3.1s-1.1 2.8-2.6 3.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M16.8 14.6c2.1.5 3.6 1.9 4.1 4.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconWhat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4.4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function IconImpact() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.5 16.5 9 11l3.5 3.5L20.5 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 6h6v6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconWhy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2.5 12 7 7.7c.7-.7 1.8-.7 2.5 0l.6.6 2-1.9c.8-.7 2-.7 2.7.1l5.7 5.9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.7 11 11 15.2c.7.7 1.9.7 2.6 0l.4-.4a1.8 1.8 0 0 0 0-2.5l-3.8-3.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m13.8 10.6 1.5 1.5c.7.7.7 1.8 0 2.5l-.3.3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const pillars = [
  {
    id: "who",
    className: "c1",
    Icon: IconWho,
    title: "who we are",
    points: [
      "Independent creative studio",
      "Founder-led, no holding company",
      "Small enough to stay close to the work",
    ],
  },
  {
    id: "what",
    className: "c2",
    Icon: IconWhat,
    title: "what we do",
    points: [
      "Brand, social, and campaign work",
      "Strategy through to final cut",
      "One team, start to finish",
    ],
  },
  {
    id: "impact",
    className: "c3",
    Icon: IconImpact,
    title: "our impact",
    points: [
      "120+ campaigns shipped",
      "40+ brands, mostly repeat clients",
      "6 years in business",
    ],
  },
  {
    id: "why",
    className: "c4",
    Icon: IconWhy,
    title: "why you need us",
    points: [
      "Fast drafts, honest feedback",
      "No account managers in between",
      "We say no to work that isn't right",
    ],
  },
];

const filmFrames = [
  { src: camera, alt: "On set" },
  { src: phoneCall, alt: "Calling a client" },
  { src: laptopReview, alt: "Reviewing moodboards" },
  { src: betweenMeetings, alt: "Between meetings" },
];

function FilmFrame({ src, alt }) {
  return (
    <div className="au-frame">
      <div className="au-hole-col">
        <span className="au-hole" />
        <span className="au-hole" />
        <span className="au-hole" />
        <span className="au-hole" />
      </div>
      <div className="au-frame-img">
        <img src={src} alt={alt} decoding="async" loading="eager" />
      </div>
      <div className="au-hole-col">
        <span className="au-hole" />
        <span className="au-hole" />
        <span className="au-hole" />
        <span className="au-hole" />
      </div>
    </div>
  );
}

export default function AboutUs() {
  return (
    <section className="au-hero" id="about">
      <div className="au-left-col">
        <div>
          <div className="au-eyebrow">about us</div>
          <h1 className="au-display">
            here&apos;s what makes us, <span className="au-accent">us</span>
          </h1>
        </div>

        <div className="au-fanblock">
          <div className="au-kicker">call us if you need</div>
          <h2 className="au-display">four things worth knowing first</h2>

          <div className="au-fan">
            {pillars.map((p) => (
              <div key={p.id} className={`au-card ${p.className}`}>
                <div className="au-tag">
                  <p.Icon />
                </div>
                <h3>{p.title}</h3>
                <ul>
                  {p.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="au-phoneblock">
          <div className="au-device">
            <div className="au-screen">
              <p>
                let&apos;s bring your vision to{" "}
                <span className="au-accent">life.</span>
              </p>
            </div>
          </div>
          <a href="#contact" className="au-contact-btn">
            get in touch →
          </a>
        </div>
      </div>

      <div className="au-filmstrip-wrap">
        <div className="au-film-viewport">
          <div className="au-film-track">
            {[...filmFrames, ...filmFrames].map((frame, i) => (
              <FilmFrame key={i} src={frame.src} alt={frame.alt} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
