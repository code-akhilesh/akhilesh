// components/Navbar.jsx
import React, { useState, useEffect, useRef, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLoader } from "../App";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setRouteLoading } = useLoader();

  const [menuOpen, setMenuOpen] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const linksRef = useRef([]);

  const navLinks = useMemo(
    () => [
      { label: "Home", path: "/home" },
      { label: "About Me", path: "/about" },
      { label: "My Skills", path: "/skills" },
      { label: "Projects", path: "/projects" },
      { label: "Let's Chat", path: "/contact" },
    ],
    []
  );

  const currentPath = location.pathname;

  const handleToggle = () => setMenuOpen((o) => !o);

  const handleLinkClick = (path) => {
    if (path !== currentPath) {
      setRouteLoading(true);
      setTimeout(() => {
        navigate(path);
        setRouteLoading(false);
      }, 2200);
    }
    setMenuOpen(false);
  };

  const handleAvatarClick = () => {
    if (currentPath !== "/status") {
      setRouteLoading(true);
      setTimeout(() => {
        navigate("/status");
        setRouteLoading(false);
      }, 2200);
    }
  };

  useEffect(() => {
    const idx = navLinks.findIndex((l) => l.path === currentPath);
    const el = linksRef.current[idx];
    if (el) {
      const r = el.getBoundingClientRect();
      const pr = el.parentElement.getBoundingClientRect();
      setUnderlineStyle({ left: r.left - pr.left, width: r.width });
    }
  }, [currentPath, navLinks]);

  return (
    <>
      <nav className={`navbar ${menuOpen ? "blurred" : ""}`}>
        <div
          className="logo-wrapper"
          role="button"
          tabIndex={0}
          onClick={handleAvatarClick}
          onKeyDown={(e) => e.key === "Enter" && handleAvatarClick()}
        >
          <div className="logo-container">
            <img
              src="https://i.postimg.cc/YCGmbW2K/akhilesh.jpg"
              alt="Akhilesh Avatar"
              className="nav-avatar"
            />
            <div className="logo-text">Akhilesh U</div>
          </div>
        </div>

        <div className="nav-menu">
          <div className={`links ${menuOpen ? "open" : ""}`}>
            {navLinks.map((link, i) => (
              <span
                key={link.path}
                ref={(el) => (linksRef.current[i] = el)}
                className={`nav-link ${
                  currentPath === link.path ? "active" : ""
                }`}
                onClick={() => handleLinkClick(link.path)}
              >
                {link.label}
              </span>
            ))}
            <span className="moving-underline" style={underlineStyle} />
          </div>
          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={handleToggle}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>
      {menuOpen && <div className="backdrop" onClick={handleToggle} />}
    </>
  );
}
