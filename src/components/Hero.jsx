
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone
} from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero hero-overlap section">

      <div className="hero-banner container">
        <motion.p
          className="banner-kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          HI, I AM
        </motion.p>

        <motion.h1
          className="banner-name"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Mayank Jadhav
        </motion.h1>

        <motion.div
          className="banner-photo-wrap"
          initial={{ opacity: 0, y: 35, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="banner-photo-glow" />
          <img
            src="/profile-cutout-transparent.png"
            alt="Mayank Jadhav"
            className="banner-photo"
          />
          
        </motion.div>

        <div className="banner-bottom-note">
          <span>INDORE, INDIA</span>
        </div>
      </div>

      <div className="hero-details hero-details-single container">

        <motion.div
          className="hero-detail-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <h2>
            Java Backend <em>Developer</em>
          </h2>

          <p className="hero-description">
            I build backend applications and REST APIs using Java,
            Spring Boot, Hibernate, and MySQL, with hands-on experience
            in database management and cloud fundamentals.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#about">
              About Me <ArrowUpRight size={17} />
            </a>

            <a className="btn btn-ghost" href="#contact">
              Hire Me <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="socials hero-contact-icons">

            <a
              href="https://github.com/mayankjadhav2004"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="https://www.linkedin.com/in/mayank-jadhav-"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>

            <a
              href="mailto:mayankjadhav3212@gmail.com"
              aria-label="Email"
            >
              <Mail />
            </a>

            <a
              href="tel:+917898809010"
              aria-label="Phone"
            >
              <Phone />
            </a>

          </div>

        </motion.div>
      </div>

      <a className="scroll-hint" href="#about">
        <ArrowDown size={15} /> SCROLL TO EXPLORE
      </a>

    </section>
  );
}
