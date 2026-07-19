# Social Chaos

A single-page marketing agency website built as part of my internship assignment. The brief was to design and build a modern, responsive marketing site — this project covers a hero/landing section, an about page, an interactive services picker with a shopping-cart-style flow, and a contact/consultation booking form, all wired together with shared React state.

**Live site:** https://social-chaos-pearl.vercel.app/

---

## Features

- **Hero** — newspaper-style masthead layout with nav, headline, rating badge, and CTA buttons.
- **About Us** — four flip-style "pillar" cards (who we are, what we do, our impact, why you need us) with gradient backgrounds and a hover-to-pop-out animation, plus an auto-scrolling behind-the-scenes filmstrip.
- **Services** — an expandable list of services with an "add to cart" interaction. Selections are tracked in shared state and rendered live in a receipt-style summary card.
- **Contact / Book a Consultation** — a two-column contact form:
  - Selected services from the cart appear as removable chips, and more can be added directly from the form (fully synced with the Services section's cart).
  - Extra consultation-specific fields (phone, best time to call, budget range).
  - A rotating slideshow of client-reaction "testimonial" images.
- **Footer** — brand recap, quick links, contact details, and a consultation CTA.

## Tech Stack

- [React](https://react.dev/) (function components + hooks)
- [Vite](https://vitejs.dev/) for dev server / build tooling
- Plain CSS (custom properties per section, no CSS framework)
- Google Fonts: Bricolage Grotesque, Space Grotesk, Fraunces, Space Mono

No backend — the contact form is a front-end demo only (it doesn't actually send an email; wire it up to a form service like Formspree, EmailJS, or your own API if you want it to be functional).

## Getting Started

```bash
# install dependencies
npm install

# run the dev server
npm run dev

# build for production
npm run build

# preview the production build locally
npm run preview
```

## Project Structure

```
src/
├── App.jsx                # top-level layout, wraps everything in CartProvider
├── main.jsx                # React entry point, sets document title
├── index.css                # global resets, CSS variables, fonts
├── CartContext.jsx        # shared cart state (used by Services + Contact)
│
├── components/
│   ├── Hero.jsx / Hero.css
│
├── AboutUs.jsx / AboutUs.css
├── Services.jsx / Services.css
├── servicesData.js        # the list of services (id, name, description, color)
├── Contact.jsx / Contact.css
├── Footer.jsx / Footer.css
│
└── assets/
    ├── camera.jpg, phone-call.jpg,
    │   laptop-review.jpg, between-meetings.jpg   (About Us filmstrip)
    └── client-love-1.jpg, client-love-2.jpg,
        client-love-3.jpg                          (Contact slideshow)
```

## Notes / Before Using This for Real

- All contact details (phone, email, address) are **placeholders** — search for `+1 (415) 555-0142`, `hello@socialchaos.studio`, and `San Francisco, CA` and swap in real ones.
- The client "testimonial" images in the contact slideshow are stock meme screenshots used for layout/demo purposes only — replace with real client testimonials or screenshots before this goes anywhere public-facing.
- `servicesData.js` drives both the Services list and the Contact form's service dropdown — edit it in one place to update both.

