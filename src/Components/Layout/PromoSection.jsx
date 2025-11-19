import React from "react";
import "./PromoSection.css";
import TonerImg from "../../assets/toner.png";
import CopierImg from "../../assets/copier1.png";

const PromoSection = () => {
  return (
    <section className="promo-section">
      <div className="promo-card">
        <div className="promo-text">
          <span className="promo-label in-stock">In Stock Now</span>
          <h3>Genuine, High-Quality Toners</h3>
          <p>Delivered where you are</p>
          <button className="promo-btn">SHOP NOW</button>
        </div>
        <div className="promo-image">
          <img src={TonerImg} alt="High quality toners" />
        </div>
      </div>

      <div className="promo-card">
        <div className="promo-text">
          <span className="promo-label available">Now Available</span>
          <h3>Spares for your Copier</h3>
          <p>Best Prices</p>
          <button className="promo-btn">SHOP NOW</button>
        </div>
        <div className="promo-image">
          <img src={CopierImg} alt="Copier spares" />
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
