import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["About", "Skills", "Experience", "Projects", "Achievements", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="nav-wrap">
    <nav className="nav container">
      <a className="brand" href="#home">MJ<span>.</span></a>
      <div className="nav-links">
        {links.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
      </div>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </nav>
    <AnimatePresence>
      {open && <motion.div className="mobile-menu" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>
        {links.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={()=>setOpen(false)}>{item}</a>)}
      </motion.div>}
    </AnimatePresence>
  </header>;
}