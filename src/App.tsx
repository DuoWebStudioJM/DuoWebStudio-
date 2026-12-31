import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { TestimonialsCTA } from "./components/TestimonialsCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#E9ECEF] text-[#212529]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <TestimonialsCTA />
      </main>
      <Footer />
    </div>
  );
}