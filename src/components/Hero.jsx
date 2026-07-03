import "./Hero.css";
import avatar from "../assets/avatar.png";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <h3>Hello, I'm</h3>

        <h1>Devi Marizha</h1>

        <h2>Full Stack Developer</h2>

        <p>
          Passionate about building responsive web
          applications using React, Spring Boot,
          and MySQL.
        </p>

        <div className="buttons">
          <button className="hire-btn">Hire Me</button>
          <button className="resume-btn">Download Resume</button>
        </div>

      </div>

      <div className="hero-image">
        <img src={avatar} alt="Devi Marizha" />
      </div>

    </section>
  );
}

export default Hero;