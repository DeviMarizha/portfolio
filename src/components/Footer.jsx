import "./Footer.css";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h3>Devi Marizha</h3>

      <p>
        Built with <FaHeart className="heart" /> using React
      </p>

      <div className="social-links">

        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

      </div>

      <p className="copyright">
        © 2026 Devi Marizha. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;