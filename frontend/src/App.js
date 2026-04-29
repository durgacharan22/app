import React from "react";
import "@/App.css";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import WhyF3 from "@/components/sections/WhyF3";
import Platform from "@/components/sections/Platform";
import Solutions from "@/components/sections/Solutions";
import Market from "@/components/sections/Market";
import About from "@/components/sections/About";
import Insights from "@/components/sections/Insights";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

function App() {
  return (
    <div className="App font-body bg-black text-white relative noise">
      <Navigation />
      <main>
        <Hero />
        <WhyF3 />
        <Platform />
        <Solutions />
        <Market />
        <About />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
