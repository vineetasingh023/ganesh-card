import React, { useState } from "react";
import "./GaneshCard.css";

const GaneshCard = () => {
  const [isCardVisible, setIsCardVisible] = useState(false);

  const handleButtonClick = () => {
    setIsCardVisible(true);
  };

  const handleCloseCard = () => {
    setIsCardVisible(false);
  };

  return (
    <div className="ganesh-card-container">
      {/* Initial display with text and circular button */}
      <div className="initial-display">
        {/* <h2 className="greeting-text">Happy Ganesh Chaturthi</h2> */}
        {/* <div className="logo-section">
          <div className="ganesha-logo">🕉️</div>
        </div> */}
        <button className="circular-button" onClick={handleButtonClick}>
          <span className="button-icon">🐘</span>
        </button>
        <p>click me</p>
      </div>

      {/* Card overlay */}
      {isCardVisible && (
        <div className="card-overlay" onClick={handleCloseCard}>
          <div className="ganesh-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={handleCloseCard}>
              ×
            </button>

            <div className="card-content">
              <div className="ganesha-image-container">
                <img
                  src="https://images.unsplash.com/photo-1567591370504-80142b28f1c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bG9yZCUyMGdhbmVzaGF8ZW58MHx8MHx8fDA%3D"
                  alt="Lord Ganesha"
                  className="ganesha-image"
                />
                <div className="ohm-sticker">🕉️</div>
              </div>

              <div className="card-text">
                <h1 className="main-wish">Happy Ganesh Chaturthi</h1>
                <p className="from-text">From: Vineeta Singh</p>
                <h3 className="mantra">Ganpati Bappa Morya</h3>
                <p className="positive-wish">
                  May Lord Ganesha bless you with wisdom, prosperity, and
                  happiness. May all obstacles be removed from your path and may
                  your life be filled with joy, success, and divine blessings.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GaneshCard;
