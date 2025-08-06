import './PixelLoader.css';
import { useEffect, useState } from 'react';

function PixelLoader({ onFinish }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => {
        const next = prev + 1;
        if (next >= 6) {
          clearInterval(interval);
          setTimeout(onFinish, 500); // slight pause
        }
        return next;
      });
    }, 125);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="pixel-loader-screen">
      <p className="pixel-loader-text">Initializing system...</p>
      <div className="pixel-grid-loader">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`pixel-bar ${i < activeIndex ? 'active' : ''}`}
          />
        )).reverse()}
      </div>
    </div>
  );
}

export default PixelLoader;
