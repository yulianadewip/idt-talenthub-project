import React from "react";
import "./css/ImageGallery.css";
import data from "../data/ImageGallery.json";

export default function ImageGallery() {
  return (
    <div className="gallery-section">
      <h2>Dipercaya oleh Lebih dari 8.000 Talenta & Mitra Unggulan</h2>
      <div className="gallery-grid">
        {data.images.map((src, index) => (
          <div key={index} className={`gallery-item item-${index}`}>
            <img src={src} alt={`gallery-${index}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

