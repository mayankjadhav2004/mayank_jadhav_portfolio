
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const timeline = [
  {
    period: "JULY 2026 — SEPTEMBER 2026",
    type: "INTERNSHIP",
    title: "Zoho Developer Intern",
    subtitle: "Infobyd",
    details: [
      "Automated CRM workflows using Deluge scripting to improve lead management processes.",
      "Integrated Zoho CRM with Zoho Creator to synchronize lead data between applications.",
      "Automated Zoho Books bill creation through Zoho Creator and configured custom CRM widgets."
    ]
  },
  {
    period: "2022 — 2026",
    type: "EDUCATION",
    title: "Bachelor of Technology",
    subtitle: "Computer Science and Engineering · Acropolis Institute of Technology and Research, Indore",
    details: ["CGPA: 7.40"]
  },
  {
    period: "2021 — 2022",
    type: "SENIOR SECONDARY",
    title: "Class XII",
    subtitle: "Ideal Academy Higher Secondary School, Indore",
    details: ["Percentage: 78%"]
  },
  {
    period: "2019 — 2020",
    type: "SECONDARY",
    title: "Class X",
    subtitle: "Ideal Academy Higher Secondary School, Indore",
    details: ["Percentage: 92%"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="MY JOURNEY"
          title="Experience &"
          accent="Education"
          text="My academic foundation and practical industry experience."
        />

        <div className="timeline">
          {timeline.map((item, index) => (
            <motion.div
              className="timeline-item"
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-card">
                <span className="timeline-type">{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
