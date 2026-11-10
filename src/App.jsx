import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  useEffect(() => { document.documentElement.classList.add("js-ready"); }, []);
  return <>
    <motion.div className="scroll-progress" style={{scaleX}}/>
    <div className="ambient ambient-a"/><div className="ambient ambient-b"/>
    <Navbar/>
    <main><Hero/><About/><Skills/><Experience/><Projects/><Achievements/><Contact/></main>
    <Footer/>
  </>;
}