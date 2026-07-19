import { useEffect, useState } from "react";
import "./Contact.css";
import { useCart } from "./CartContext";
import services from "./servicesData";
import clientLove1 from "./assets/client-love-1.jpg";
import clientLove2 from "./assets/client-love-2.jpg";
import clientLove3 from "./assets/client-love-3.jpg";

const clientMoments = [
  { src: clientLove1, alt: "A client's reaction to their results" },
  { src: clientLove2, alt: "Handing off the digital marketing headache" },
  { src: clientLove3, alt: "A client showing off their growing numbers" },
];

export default function Contact() {
  const { cart, toggle } = useCart();
  const [notes, setNotes] = useState("");
  const [addValue, setAddValue] = useState("");
  const [activeMeme, setActiveMeme] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveMeme((i) => (i + 1) % clientMoments.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const selected = cart
    .map((id) => services.find((s) => s.id === id))
    .filter(Boolean);

  const available = services.filter((s) => !cart.includes(s.id));

  const handleAddService = (e) => {
    const id = e.target.value;
    if (id) toggle(id);
    setAddValue("");
  };

  return (
    <section className="ct-section" id="contact">
      <div className="ct-inner">
        <div className="ct-left">
          <div className="ct-eyebrow">start a project</div>
          <h2 className="ct-display">
            let&apos;s build your <span className="ct-accent">digital future</span>
          </h2>
          <p className="ct-desc">
            Tell us about you and how we can help — pick your services, add
            any details, and book a free consultation. We'll get back to you
            within two working days.
          </p>

          <div className="ct-meme-kicker">how it feels to work with us</div>
          <div className="ct-meme-wrap">
            {clientMoments.map((m, i) => (
              <img
                key={i}
                src={m.src}
                alt={m.alt}
                className={`ct-meme-slide${i === activeMeme ? " is-active" : ""}`}
                loading="lazy"
              />
            ))}
            <div className="ct-meme-dots">
              {clientMoments.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`ct-meme-dot${i === activeMeme ? " is-active" : ""}`}
                  aria-label={`Show client story ${i + 1}`}
                  onClick={() => setActiveMeme(i)}
                />
              ))}
            </div>
          </div>

          <div className="ct-info-row">
            <div className="ct-info-item">
              <span className="ct-info-icon">📞</span>
              <span>+1 (415) 555-0142</span>
            </div>
            <div className="ct-info-item">
              <span className="ct-info-icon">📍</span>
              <span>San Francisco, CA</span>
            </div>
            <div className="ct-info-item">
              <span className="ct-info-icon">✉️</span>
              <span>hello@socialchaos.studio</span>
            </div>
          </div>
        </div>

        <div className="ct-card">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const btn = e.currentTarget.querySelector(".ct-submit");
              btn.textContent = "consultation booked ✓";
            }}
          >
            <div className="ct-field">
              <label htmlFor="ct-name">your name</label>
              <input id="ct-name" type="text" placeholder="Name" required />
            </div>

            <div className="ct-row2">
              <div className="ct-field">
                <label htmlFor="ct-email">your email</label>
                <input
                  id="ct-email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
              <div className="ct-field">
                <label htmlFor="ct-phone">your phone</label>
                <input
                  id="ct-phone"
                  type="tel"
                  placeholder="For the consultation call"
                />
              </div>
            </div>

            <div className="ct-field">
              <label htmlFor="ct-add-service">services</label>

              {selected.length > 0 && (
                <div className="ct-chips">
                  {selected.map((s) => (
                    <span className="ct-chip" key={s.id}>
                      {s.name}
                      <button
                        type="button"
                        className="ct-chip-remove"
                        aria-label={`Remove ${s.name}`}
                        onClick={() => toggle(s.id)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <select
                id="ct-add-service"
                className="ct-select"
                value={addValue}
                onChange={handleAddService}
              >
                <option value="">
                  {selected.length === 0
                    ? "select a service"
                    : "+ add another service"}
                </option>
                {available.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="ct-row2">
              <div className="ct-field">
                <label htmlFor="ct-time">best time to call</label>
                <select id="ct-time" className="ct-select" defaultValue="">
                  <option value="" disabled>
                    pick a window
                  </option>
                  <option value="morning">morning (9am–12pm)</option>
                  <option value="afternoon">afternoon (12–5pm)</option>
                  <option value="evening">evening (5–8pm)</option>
                </select>
              </div>
              <div className="ct-field">
                <label htmlFor="ct-budget">budget range</label>
                <select id="ct-budget" className="ct-select" defaultValue="">
                  <option value="" disabled>
                    select a range
                  </option>
                  <option value="under-5k">under $5k</option>
                  <option value="5-15k">$5k – $15k</option>
                  <option value="15-50k">$15k – $50k</option>
                  <option value="50k-plus">$50k+</option>
                </select>
              </div>
            </div>

            <div className="ct-field">
              <label htmlFor="ct-msg">anything else?</label>
              <textarea
                id="ct-msg"
                placeholder="Timeline, goals, links to references..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button className="ct-submit" type="submit">
              <span className="ct-submit-icon">▶</span>
              book consultation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
