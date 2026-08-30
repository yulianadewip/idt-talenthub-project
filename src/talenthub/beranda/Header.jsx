import React from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, CheckCircle, Award, Users } from "react-feather";
import "./css/Header.css";

export default function Header() {
  return (
    <section className="beranda-hero">
      <div className="hero-container">
        {/* Left Text Column */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            <span>Platform Karir Resmi Solo Technopark</span>
          </div>

          <h1 className="hero-title">
            Mulai Langkah Karier Anda Bersama <br />
            <span className="talent-text">Talent</span>
            <span className="hub-text">Hub</span>
          </h1>

          <p className="hero-desc">
            Akses ratusan lowongan kerja terverifikasi, pelatihan vokasi bersertifikasi, dan jejaring industri sains & teknologi terdepan di Indonesia.
          </p>

          <div className="hero-cta-group">
            <Link to="/caripekerjaan" className="btn-hero-primary">
              <Search size={18} /> Jelajahi Lowongan
            </Link>
            <Link to="/tentang" className="btn-hero-secondary">
              Pelajari Ekosistem <ArrowRight size={18} />
            </Link>
          </div>

          {/* Key Stats Counter */}
          <div className="hero-stats">
            <div className="stat-item">
              <strong className="stat-number">5.000+</strong>
              <span className="stat-label">Talenta Sukses</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong className="stat-number">250+</strong>
              <span className="stat-label">Mitra Industri</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong className="stat-number">100%</strong>
              <span className="stat-label">Terverifikasi</span>
            </div>
          </div>
        </div>

        {/* Right Graphic Column */}
        <div className="hero-visual">
          <div className="visual-wrapper">
            <img
              className="img-berandatalent"
              src="/img-berandatalent.png"
              alt="TalentHub Solo Technopark"
            />

            {/* Floating Info Cards */}
            <div className="floating-card float-top">
              <div className="card-icon-gold">
                <Award size={18} />
              </div>
              <div>
                <strong>Sertifikasi Resmi</strong>
                <small>Standar Industri Global</small>
              </div>
            </div>

            <div className="floating-card float-bottom">
              <div className="card-icon-blue">
                <CheckCircle size={18} />
              </div>
              <div>
                <strong>98% Lolos Seleksi</strong>
                <small>Alumni Solo Technopark</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}