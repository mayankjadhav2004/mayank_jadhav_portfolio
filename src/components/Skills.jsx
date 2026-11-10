
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  Cloud,
  Coffee,
  Braces,
  FileCode2,
  Globe,
  GitBranch,
  Github,
  Send,
  Boxes,
  Network,
  Layers,
  Workflow,
  Terminal,
  Cpu,
  HardDrive,
  Code,
} from "lucide-react";

import SectionTitle from "./SectionTitle";
import { skills } from "../data/portfolio";

const categoryIcons = {
  "Programming": Code2,
  "Backend & Frameworks": Server,
  "Web Technologies": Globe,
  "Database": Database,
  "Tools": Wrench,
  "Core Concepts": BrainCircuit,
  "Cloud": Cloud,
};

const skillIcons = {
  Java: Coffee,
  "C++": Code,
  SQL: Database,
  Spring: LeafIcon,
  "Spring Boot": Server,
  "Spring MVC": Workflow,
  Hibernate: Layers,
  "Spring Data JPA": Database,
  "REST APIs": Network,
  JDBC: HardDrive,
  JSP: FileCode2,
  Servlets: Terminal,
  MySQL: Database,
  Git: GitBranch,
  GitHub: Github,
  Postman: Send,
  "IntelliJ IDEA": Code2,
  Maven: Boxes,
  OOP: Braces,
  "Collections Framework": Boxes,
  "Data Structures": Network,
  "AWS Cloud Practitioner": Cloud,
  "AWS Solutions Architect – Associate": Cloud,
};

function LeafIcon(props) {
  return <Workflow {...props} />;
}

export default function Skills() {
  return (
    <section id="skills" className="section skills-showcase">
      <div className="container">
        <SectionTitle
          eyebrow="MY TOOLKIT"
          title="Technical"
          accent="Skills"
          text="Technologies I work with"
        />

        <div className="technical-skills-grid">
          {skills.map((group, index) => {
            const CategoryIcon =
              categoryIcons[group.group] || Code2;

            return (
              <motion.div
                className="technical-category-card"
                key={group.group}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="technical-category-heading">
                  <CategoryIcon size={25} strokeWidth={2.5} />
                  <h3>{group.group}</h3>
                </div>

                <div className="technical-items-grid">
                  {group.items.map((item) => {
                    const SkillIcon = skillIcons[item] || Code2;

                    return (
                      <motion.div
                        className="technical-skill-item"
                        key={item}
                        whileHover={{ y: -5, scale: 1.04 }}
                        transition={{ duration: 0.2 }}
                      >
                        <SkillIcon
                          className="technical-skill-icon"
                          size={34}
                          strokeWidth={2.3}
                        />
                        <span>{item}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
