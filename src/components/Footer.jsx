import './Footer.css';
import { FaGithub } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

function Footer() {
  return (
    <footer className="footer">
      {/* Logo SVG (optional — add your logo here if needed) */}
      <div className="footer-logo">
        <svg
          width="157"
          height="40"
          viewBox="0 0 157 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Your SVG logo goes here (optional) */}
        </svg>
      </div>

      {/* Copyright */}
      <p>© 2025 Akhilesh. All rights reserved.</p>

      {/* Social Icons */}
      <div className="socials">
        <a href="mailto:akhilesh277u@gmail.com" title="akhilesh277u@gmail.com" target="_blank" rel="noreferrer">
          <MdEmail />
        </a>
        <a href="https://github.com/code-akhilesh" title="code-akhilesh" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
