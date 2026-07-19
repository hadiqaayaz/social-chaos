import Hero from "./components/Hero";
import "./components/Hero.css";
import AboutUs from "./AboutUs";
import Services from "./Services";
import Contact from "./Contact";
import Footer from "./Footer";
import { CartProvider } from "./CartContext";

function App() {
  return (
    <CartProvider>
      <Hero />
      <AboutUs />
      <Services />
      <Contact />
      <Footer />
    </CartProvider>
  );
}

export default App;