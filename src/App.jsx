import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CarsGrid from "./components/CarsGrid";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useState } from "react";

export default function App() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <>
        <Navbar openModal={openModal} setOpenModal={setOpenModal} />
        <Hero setOpenModal={setOpenModal} />
        <CarsGrid />
        <CTA setOpenModal={setOpenModal} />
        <Contact />
        <Footer />
      </>
    </div>
  );
}
