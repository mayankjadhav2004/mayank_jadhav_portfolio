import { motion } from "framer-motion";
import { Award, Camera, Trophy } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { achievements, certifications } from "../data/portfolio";

const icons = [Award, Camera, Trophy];
export default function Achievements() {
  return <section id="achievements" className="section section-alt"><div className="container">
    <SectionTitle eyebrow="BEYOND THE CODE" title="Leadership &" accent="Achievements" text="Experiences that strengthened my teamwork, creativity and ownership."/>
    <div className="achievement-grid">{achievements.map((a,i)=>{const Icon=icons[i];return <motion.div className="achievement-card" key={a.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="achievement-icon"><Icon/></div><h3>{a.title}</h3><span>{a.org}</span><p>{a.detail}</p></motion.div>})}</div>
    <div className="cert-heading"><span className="section-eyebrow">LEARNING NEVER STOPS</span><h3>Certifications</h3></div>
    <div className="cert-grid">{certifications.map((c,i)=><motion.div className="cert-card" key={c.name} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}><span className="cert-index">0{i+1}</span><div><h4>{c.name}</h4><p>{c.issuer} · {c.year}</p></div></motion.div>)}</div>
  </div></section>;
}