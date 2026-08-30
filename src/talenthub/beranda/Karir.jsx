import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "react-feather";
import karirList from "../../data/KarirList.json";
import "./css/Karir.css";

export default function Karir() {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="section-karir">
      <div className="karir-container">
        <div className="karir-header-row">
          <div className="karir-header-text">
            <span className="section-pill">Kisah Sukses Alumni</span>
            <h2 className="section-title">5.000+ Karir Tercapai Bersama STP</h2>
            <p className="section-subtitle">
              Dengarkan cerita inspiratif dari talenta yang berhasil membangun karir di perusahaan impian.
            </p>
          </div>

          <div className="carousel-nav-buttons">
            <button 
              onClick={() => handleScroll("left")}
              className="carousel-btn"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => handleScroll("right")}
              className="carousel-btn"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="karir-scroll-wrapper" ref={scrollRef}>
          <div className="karir-cards-track">
            {karirList.map((talent) => (
              <div key={talent.id} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="talent-avatar-box">
                    <img 
                      src={`/${talent.foto}`} 
                      alt={talent.nama} 
                      className="talent-avatar-img"
                      onError={(e) => { e.target.src = "/img-daftar.png"; }}
                    />
                  </div>
                  <div>
                    <h3 className="talent-name">{talent.nama}</h3>
                    <span className="talent-role">{talent.posisi}</span>
                  </div>
                </div>

                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="star-filled" />
                  ))}
                </div>

                <p className="testimonial-quote">
                  "{talent.deskripsi}"
                </p>

                <div className="alumni-badge">
                  <span>✓ Alumni Terverifikasi STP</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

