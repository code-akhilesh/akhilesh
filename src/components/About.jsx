// About.jsx
import React, { useEffect, useState } from 'react';
import './About.css';
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

function About() {
  const [fadeIn, setFadeIn] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleImageClick = () => setShowImageModal(true);
  const handleCloseModal = () => setShowImageModal(false);

  return (
    <div className={`about-container ${fadeIn ? 'fade-in' : ''}`}>
      <div className="about-sections">

        {/* Profile Card */}
        <div className="about-card">
          <div
            className="avatar-ring rotating-ring"
            onClick={handleImageClick}
            title="Click to view full"
            style={{ cursor: 'pointer' }}
          >
            <img
              src="https://i.postimg.cc/YCGmbW2K/akhilesh.jpg"
              alt="Akhilesh Avatar"
              className="avatar"
            />
          </div>
          <h1>Akhilesh U</h1>
          <p className="role">Full Stack Developer</p>
          <p className="bio">
            I'm really passionate about coding and building websites. I like experimenting with design stuff too, like editing photos and videos when I get free time.
            Also, I’ve been into writing lately — maybe someday I’ll even write a novel, who knows.
            I enjoy playing mind games like chess, it kinda helps me think better.
            Right now, I’m focusing on preparing for DCET, hoping to get into a good college.
            Still learning every day and trying to get better at what I love doing.
          </p>
          <div className="socials">
            <a href="mailto:akhilesh277u@gmail.com" title="akhilesh277u@gmail.com" target="_blank" rel="noreferrer"><MdEmail /></a>
            <a href="https://github.com/code-akhilesh" title="code-akhilesh" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="https://linkedin.com" title="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          </div>
        </div>

        {/* Timeline + Certificate */}
        <div className="about-sections-row">
          <div className="timeline-container">
            <h2 className="timeline-title">Education</h2>
            <div className="timeline">
              <div className="milestone-box">
                <div className="circle filled"></div>
                <div className="content">
                  <h3>SSLC</h3>
                  <p>Completed with distinction</p>
                </div>
              </div>
              <div className="milestone-box">
                <div className="circle empty"></div>
                <div className="content">
                  <h3>Diploma in Computer Science and Engineering</h3>
                  <p>Currently pursuing – 3rd year</p>
                </div>
              </div>
            </div>
          </div>

          <div className="education-cert-container">
            <h2>Wadhwani Certificate</h2>
            <ul className="cert-list">
              <li>
                <span>JobReady Employability Skills Certifications</span>
                <a
                  href="https://online.flippingbook.com/view/479931983/"
                  target="_blank"
                  rel="noreferrer"
                  className="download-btn"
                >
                  <FaExternalLinkAlt />‎ View Online
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <div className="image-modal" onClick={handleCloseModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <img src="https://i.postimg.cc/YCGmbW2K/akhilesh.jpg" alt="Akhilesh Full" />
            <button className="close-button" onClick={handleCloseModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default About;
