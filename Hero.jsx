import React from "react";

function Hero() {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1>Order Your Favourite Food Here</h1>
        <p>
          Choose from a diverse menu featuring a delectable array of dishes
          crafted with the finest ingredients and culinary expertise.
        </p>
        <button className="hero-button">View More</button>
      </div>

      <div className="hero-image">
        <img
          src="https://img.freepik.com/premium-photo/various-colorful-ice-cream-paper-cup_820340-36320.jpg"
          alt="Ice Cream"
        />
      </div>
    </div>
  );
}

export default Hero;