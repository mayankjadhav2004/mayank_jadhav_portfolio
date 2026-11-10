
const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-heading">
          <span className="about-label">GET TO KNOW ME</span>
          <h2>About Me</h2>
          <div className="about-underline"></div>
          <p>
            Get to know more about who I am, what I do, and my skills.
          </p>
        </div>

        <div className="about-content">
          <h3>Hello! I'm Mayank Jadhav</h3>

          <p>
            I'm a Computer Science and Engineering graduate from
            Acropolis Institute of Technology and Research, Indore,
            with a strong interest in Java Backend Development.
          </p>

          <p>
            I have hands-on experience building Java applications,
            developing REST APIs, working with Spring Boot, Hibernate
            and MySQL, and implementing backend business logic.
          </p>

          <p>
            During my Zoho Developer Internship at Infobyd, I worked
            with Zoho CRM, Zoho Creator and Deluge scripting to
            develop business workflow automations and integrations.
          </p>

          <p>
            I enjoy solving problems, writing clean code and learning
            technologies that help me build practical applications.
            I'm looking forward to growing as a Java Backend Developer.
          </p>

          <div className="about-stats">
            <div>
              <strong>7.40</strong>
              <span>CGPA</span>
            </div>
            <div>
              <strong>2022–26</strong>
              <span>B.TECH CSE</span>
            </div>
            <div>
              <strong>3</strong>
              <span>PROJECTS</span>
            </div>
          </div>

          <a
            href="/resume.pdf"
            className="about-resume-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default About;
