import React, { useState } from 'react';
import './MarqueeCards.css';

const MarqueeCards = () => {
  const [stopScroll, setStopScroll] = useState(false);

  const cardData = [
    {
      title: "Love Coding",
      image: "https://i.postimg.cc/HsWhtJsb/coding.webp",
    },
    {
      title: "Animation",
      image: "https://i.postimg.cc/52LLYgdg/animator.webp",
    },
    {
      title: "Photoshop",
      image: "https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmlkZW8lMjBlZGl0aW5nfGVufDB8fDB8fHww",
    },
    {
      title: "Learning New Concepts",
      image: "https://images.unsplash.com/photo-1725582204531-98cca23aa8d2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bm92ZWwlMjBhdXRob3J8ZW58MHx8MHx8fDA%3D",
    },
  ];

  return (
    <div
      className="marquee-container"
      onMouseEnter={() => setStopScroll(true)}
      onMouseLeave={() => setStopScroll(false)}
    >
      <div className="fade-left"></div>
      <div
        className={`marquee-inner ${stopScroll ? "paused" : ""}`}
        style={{ animationDuration: `${cardData.length * 2.5}s` }}
      >
        <div className="card-group">
          {[...cardData, ...cardData].map((card, index) => (
            <div className="card" key={index}>
              <img src={card.image} alt={card.title} />
              <div className="card-content">
                <p>{card.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="fade-right"></div>
    </div>
  );
};

export default MarqueeCards;
