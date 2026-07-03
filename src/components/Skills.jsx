import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaAws,
} from "react-icons/fa";

import { SiSpringboot, SiMysql, SiPostman } from "react-icons/si";

function Skills() {
  return (
    <section className="skills" id="skills">

      <h2>Technical Skills</h2>

      <div className="skills-container">

        <div className="skill-card">
          <h3>Frontend</h3>

          <div className="skill">
            <FaHtml5 className="icon html" />
            <span>HTML</span>
          </div>

          <div className="skill">
            <FaCss3Alt className="icon css" />
            <span>CSS</span>
          </div>

          <div className="skill">
            <FaJs className="icon js" />
            <span>JavaScript</span>
          </div>

          <div className="skill">
            <FaReact className="icon react" />
            <span>React</span>
          </div>

        </div>

        <div className="skill-card">
          <h3>Backend</h3>

          <div className="skill">
            <FaJava className="icon java" />
            <span>Java</span>
          </div>

          <div className="skill">
            <SiSpringboot className="icon spring" />
            <span>Spring Boot</span>
          </div>

        </div>

        <div className="skill-card">
          <h3>Database</h3>

          <div className="skill">
            <SiMysql className="icon mysql" />
            <span>MySQL</span>
          </div>

        </div>

        <div className="skill-card">
          <h3>Tools</h3>

          <div className="skill">
            <FaGitAlt className="icon git" />
            <span>Git</span>
          </div>

          <div className="skill">
            <FaGithub className="icon github" />
            <span>GitHub</span>
          </div>

          <div className="skill">
            <SiPostman className="icon postman" />
            <span>Postman</span>
          </div>

        </div>

        <div className="skill-card">
          <h3>Cloud</h3>

          <div className="skill">
            <FaAws className="icon aws" />
            <span>AWS EC2 & S3</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;