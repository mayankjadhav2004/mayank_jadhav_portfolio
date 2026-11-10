import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { projects } from "../data/portfolio";

export default function Projects() {
  return <section id="projects" className="section"><div className="container">
    <SectionTitle eyebrow="SELECTED WORK" title="Projects that" accent="solve problems." text="A selection of applications I've worked on using Java and backend technologies."/>
    <div className="projects-grid">{projects.map((project,i)=><motion.article className="project-card" key={project.number} initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}>
      <div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span></div>
      <div className="project-graphic"><span className="graphic-orb"/><span className="graphic-symbol">{["⌘","▥","＋","✳"][i]}</span><span className="graphic-lines"/></div>
      <h3>{project.title}</h3><h4>{project.subtitle}</h4><p>{project.description}</p>
      <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <a className="project-link" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> View GitHub <ArrowUpRight size={15}/></a>
    </motion.article>)}</div>
    <p className="project-note">Project links currently point to your GitHub profile. Replace each with its specific repository URL when available.</p>
  </div></section>;
}