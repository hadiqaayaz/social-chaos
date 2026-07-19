import { useState } from "react";
import "./Services.css";
import services from "./servicesData";
import { useCart } from "./CartContext";

export default function Services() {
  const { cart, toggle } = useCart();
  const [expandedId, setExpandedId] = useState(null);

  const inCart = (id) => cart.includes(id);
  const toggleExpanded = (id) =>
    setExpandedId((prev) => (prev === id ? null : id));

  const orderDate = new Date().toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <section className="sv-section" id="services">
      <div className="sv-inner">
        <div className="sv-eyebrow">our services</div>
        <h2 className="sv-display">
          add your services <span className="sv-accent">to cart</span>
        </h2>
        <p className="sv-sub">
          Pick what you need below — then scroll down to see it all add up.
        </p>

        <div className="sv-grid">
          <div className="sv-list">
            {services.map((s) => {
              const isOpen = expandedId === s.id;
              return (
                <div className="sv-item" key={s.id}>
                  <div
                    className="sv-row"
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleExpanded(s.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleExpanded(s.id);
                      }
                    }}
                  >
                    <span className="sv-dot" style={{ background: s.color }} />
                    <span className="sv-name">{s.name}</span>

                    <button
                      type="button"
                      className={`sv-action ${inCart(s.id) ? "is-active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(s.id);
                      }}
                    >
                      {inCart(s.id) ? "✓ added" : "+ add"}
                    </button>

                    <span className={`sv-chevron ${isOpen ? "is-open" : ""}`}>
                      ›
                    </span>
                  </div>

                  {isOpen && (
                    <div className="sv-desc">
                      <p>{s.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="sv-receipt-wrap">
            <div className="sv-receipt">
              <div className="sv-receipt-head">
                <div className="sv-receipt-title">social chaos receipt</div>
                <div className="sv-receipt-meta">
                  order #{String(cart.length).padStart(3, "0")} · {orderDate}
                </div>
              </div>

              <div className="sv-receipt-cols">
                <span>qty</span>
                <span>service</span>
                <span>status</span>
              </div>

              {cart.length === 0 ? (
                <div className="sv-receipt-empty">
                  nothing in your cart yet — tap a service to add it.
                </div>
              ) : (
                cart.map((id, i) => {
                  const s = services.find((x) => x.id === id);
                  return (
                    <div className="sv-receipt-line" key={id}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <span>{s.name}</span>
                      <span>added ✓</span>
                    </div>
                  );
                })
              )}

              <div className="sv-receipt-total">
                <span>total</span>
                <span>
                  {cart.length} service{cart.length !== 1 ? "s" : ""} selected
                </span>
              </div>

              <a href="#contact" className="sv-receipt-btn">
                send this to us →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
