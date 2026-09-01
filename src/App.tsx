import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Features from "./components/Features/Features";
import ProductsPricing from "./components/ProductsPricing/ProductsPricing";
import Community from "./components/Community/Community";
// import Integrations from "./components/Integrations/Integrations";
// import Testimonials from "./components/Testimonials/Testimonials";
// import CTA from "./components/CTA/CTA";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import FAQ from "./components/FAQ/FAQ";
// import ClientTestimonials from "./components/ClientTestimonials/ClientTestimonials";
import Footer from "./components/Footer/Footer";
import AskForQuestion from "./pages/AskForQuestion";
import ApplyPilot from "./pages/ApplyPilot";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />

              <main>
                <Hero />
                <Features />
                <ProductsPricing />
                <Community />
                {/* <Integrations /> */}
                {/* <Testimonials /> */}
                {/* <CTA /> */}
                <HowItWorks />
                <FAQ />
                {/* <ClientTestimonials /> */}
              </main>

              <Footer />
            </>
          }
        />
        <Route path="/ask-for-question" element={<AskForQuestion />} />
        <Route path="/apply-pilot" element={<ApplyPilot />} />
      </Routes>
    </BrowserRouter>
  );
}
