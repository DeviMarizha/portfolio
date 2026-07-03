import "./Contact.css";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p>
        I'm currently looking for Software Developer opportunities.
        Feel free to reach out!
      </p>

      <div className="contact-info">

        <div className="contact-card">
          <FaEnvelope className="contact-icon" />
          <span>yourmail@gmail.com</span>
        </div>

        <div className="contact-card">
          <FaPhone className="contact-icon" />
          <span>+91 XXXXX XXXXX</span>
        </div>

        <div className="contact-card">
          <FaGithub className="contact-icon" />
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="contact-card">
          <FaLinkedin className="contact-icon" />
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;