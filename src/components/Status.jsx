// components/Status.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Status.css";

export default function Status() {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(iv);
          navigate("/home");
          return 100;
        }
        return p + 2;
      });
    }, 50);
    return () => clearInterval(iv);
  }, [navigate]);

  return (
    <div className="status-container">
      <div className="status-bar">
        <div className="status-progress" style={{ width: `${progress}%` }} />
      </div>
      <div className="status-content">
        <img
          src="https://i.postimg.cc/YCGmbW2K/akhilesh.jpg"
          alt="Status"
          className="status-avatar"
        />
        <p className="status-text">Stay tuned, get updates!! 🔥</p>
      </div>
    </div>
  );
}
