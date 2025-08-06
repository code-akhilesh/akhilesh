import './Home.css';
import MarqueeCards from './MarqueeCards.jsx';

function Home() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>
            Hey there, I'm <span className="highlight">Akhilesh U</span>
          </h1>
          <p className="hero-description">
            A curious mind who codes, creates, and constantly learns. From building web apps to editing visuals,
            diving into books to writing stories — I blend logic with imagination to craft unique digital experiences.
          </p>

          <div className="sub-text">
            {[
              "Full Stack Developer",
              "Creative Technologist",
              "UI/UX Explorer",
              "Bookworm",
              "Code Addict",
            ].map((role, index) => (
              <span className="role-tag" key={index}>{role}</span>
            ))}
          </div>

          <div className="hero-buttons">
            <a href="/projects" className="btn">View Projects</a>
            <a href="/skills" className="btn">Skills</a>
            {/* <a href="/resume.pdf" className="btn outline" download>Download Resume</a> */}
          </div>

          <div className="interests-section">
            <h2>My Creative Playground</h2>
            <p>
               I love diving into all things tech and creativity. Lately, I’ve been geeking out over 
              <br /> <strong>full-stack projects, slick UI designs, story writing, and leveling up my coding skills.</strong>
            </p>
            <MarqueeCards />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
