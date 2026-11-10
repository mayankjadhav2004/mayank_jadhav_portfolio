
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Send, MapPin } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "mayankjadhav3212@gmail.com",
    link: "mailto:mayankjadhav3212@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 7898809010",
    link: "tel:+917898809010",
  },
  {
    icon: Github,
    title: "GitHub",
    value: "github.com/mayankjadhav2004",
    link: "https://github.com/mayankjadhav2004",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "Connect with me on LinkedIn",
    link: "https://www.linkedin.com/in/mayank-jadhav-/",
  },
];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const name = form.get("name");
    const email = form.get("email");
    const subject = form.get("subject");
    const message = form.get("message");

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href =
      `mailto:mayankjadhav3212@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Get In Touch</h2>
          <p>Let's discuss your next opportunity or project.</p>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's Connect!</h3>
            <p className="contact-intro">
              I'm always interested in hearing about new opportunities,
              exciting projects and meaningful collaborations. Feel free
              to reach out!
            </p>

            <div className="contact-info-list">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    href={item.link}
                    target={item.title === "Phone" || item.title === "Email" ? undefined : "_blank"}
                    rel="noreferrer"
                    className="contact-info-card"
                    key={item.title}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="contact-icon">
                      <Icon size={21} />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.value}</small>
                    </span>
                  </motion.a>
                );
              })}

              <div className="contact-info-card location-card">
                <span className="contact-icon">
                  <MapPin size={21} />
                </span>
                <span>
                  <strong>Location</strong>
                  <small>Indore, Madhya Pradesh, India</small>
                </span>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Send Me a Message</h3>

            <label htmlFor="contact-name">Full Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What is this about?"
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Write your message..."
              required
            />

            <button type="submit" className="contact-submit">
              Send Message <Send size={17} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
