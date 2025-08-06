import './Projects.css';
import { FaLaptopCode, FaDatabase, FaBuilding, FaUtensils } from 'react-icons/fa';

function Projects() {
  return (
    <section className="projects-section fade-in">
      <div className="projects-header">
        <h2 className="projects-title">Recent Projects</h2>
        <p className="projects-subtitle">These are some of the projects I have done recently.</p>
      </div>

      <div className="projects-grid">
        {/* Project 1 */}
        <div className="project-card">
          <div className="project-icon"><FaLaptopCode /></div>
          <h3 className="project-name">Portfolio Website</h3>
          <p className="project-description">
            A responsive portfolio to showcase my work, skills, and background in a professional layout.
          </p>
          <p className="project-tech">
            Built with HTML, CSS, JavaScript
          </p>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <div className="project-icon"><FaDatabase /></div>
          <h3 className="project-name">College Database Website</h3>
          <p className="project-description">
            A web-based platform where students can view their academic information and staff can add or delete student data. Built for efficient data management in a college environment.
          </p>
          <p className="project-tech">
            Built with MySQL, HTML, CSS, JavaScript, Python
          </p>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <div className="project-icon"><FaBuilding /></div>
          <h3 className="project-name">Softionik Company Visit</h3>
          <p className="project-description">
            An academic industrial visit to Softionik, where I learned about real-world software development cycles, tech stacks, and startup culture. The visit provided insights into the IT industry's work environment and how client-focused solutions are built.
          </p>
          <p className="project-tech">
            Organized by College, Report made with Docs & Research
          </p>
        </div>

        {/* Project 4 */}
        <div className="project-card">
          <div className="project-icon"><FaUtensils /></div>
          <h3 className="project-name">Crust Restaurant Website</h3>
          <p className="project-description">
            A stylish and user-friendly restaurant website created as a group project assigned by college. It features menu browsing, reservation options, and responsive design.
          </p>
          <p className="project-tech">
            Built with HTML, CSS, Bootstrap, JavaScript
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
