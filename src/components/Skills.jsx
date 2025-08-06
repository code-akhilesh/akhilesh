import './Skills.css';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython } from 'react-icons/fa';
import {
  SiMysql,
  SiAdobephotoshop,

} from 'react-icons/si';

const skills = [
  { name: "HTML", icon: <FaHtml5 />, description: "Frontend Markup Language" },
  { name: "CSS", icon: <FaCss3Alt />, description: "Styling Web Pages" },
  { name: "JavaScript", icon: <FaJs />, description: "Dynamic Interactions" },
  { name: "React", icon: <FaReact />, description: "Frontend Framework" },
  { name: "Python", icon: <FaPython />, description: "Programming & ML" },
  { name: "Database", icon: <SiMysql />, description: "MySQL & Mongo DB" },
  { name: "Photoshop", icon: <SiAdobephotoshop />, description: "Graphic Design" }
];

function Skills() {
  return (
    <section className="skills-section">
      <h1 className="skills-title">📚 Tech That Fuels Me</h1>
      <p className="skills-subtitle">
        From crisp visuals to clean logic, these are the skills that help me build, design, and create with confidence.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div
            className="skill-card"
            key={index}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="skill-icon">{skill.icon}</div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-description">{skill.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
