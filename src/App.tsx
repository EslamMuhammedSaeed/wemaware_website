import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Features from "./components/Features/Features";
import ProductsPricing from "./components/ProductsPricing/ProductsPricing";
import Community from "./components/Community/Community";
import Integrations from "./components/Integrations/Integrations";
import Testimonials from "./components/Testimonials/Testimonials";
import CTA from "./components/CTA/CTA";
import RequestDemo from "./components/RequestDemo/RequestDemo";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <ProductsPricing />
        <Community />
        <Integrations />
        <Testimonials />
        <CTA />
        <RequestDemo />
      </main>

      <Footer />
    </>
  );
}
