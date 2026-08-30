import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import feather from "feather-icons";
import "./css/Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    feather.replace();
  }, [subscribed]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="stp-footer">
      <div className="footer-top-container">
        {/* Kolom 1: Profil & Brand */}
        <div className="footer-col footer-col-brand">
          <Link to="/" className="footer-brand-logo">
            <img src="/logo-stp.png" alt="Solo Technopark" className="footer-logo" />
            <div className="brand-text">
              <span className="brand-title">Talent<span className="brand-accent">Hub</span></span>
              <span className="brand-sub">Solo Technopark</span>
            </div>
          </Link>
          <p className="footer-desc">
            Pusat pengembangan vokasi sains, teknologi, dan ekosistem talenta digital terdepan di Indonesia menuju kawasan yang inovatif dan berdaya saing global.
          </p>
          <div className="footer-social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok">
              <i className="fab fa-tiktok"></i>
            </a>
          </div>
        </div>

        {/* Kolom 2: Navigasi Cepat */}
        <div className="footer-col">
          <h4 className="footer-heading">Navigasi Utama</h4>
          <ul className="footer-links-list">
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/caripekerjaan">Cari Lowongan Kerja</Link></li>
            <li><Link to="/tentang">Tentang Solo Technopark</Link></li>
            <li><Link to="/kontak">Hubungi Kami</Link></li>
            <li><Link to="/profil">Profil & Portofolio</Link></li>
          </ul>
        </div>

        {/* Kolom 3: Ekosistem STP */}
        <div className="footer-col">
          <h4 className="footer-heading">Ekosistem STP</h4>
          <ul className="footer-links-list">
            <li><a href="#etraining">e-Training & Sertifikasi</a></li>
            <li><Link to="/caripekerjaan">Talent Hub IDT</Link></li>
            <li><a href="#ecommerce">e-Commerce UMKM Solo</a></li>
            <li><a href="#metaverse">Metaverse & AI Lab</a></li>
            <li><a href="#inkubasi">Inkubasi Startup & Riset</a></li>
          </ul>
        </div>

        {/* Kolom 4: Newsletter & Kontak */}
        <div className="footer-col footer-col-contact">
          <h4 className="footer-heading">Dapatkan Info Lowongan</h4>
          <p className="footer-newsletter-text">
            Berlangganan buletin berkala info lowongan terbaru dan pelatihan teknologi langsung di email Anda.
          </p>

          <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Masukkan email Anda..." 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" className="newsletter-btn">
              Langganan
            </button>
          </form>

          {subscribed && (
            <p className="newsletter-success">
              ✓ Terima kasih! Anda berhasil berlangganan.
            </p>
          )}

          <div className="footer-contact-mini">
            <p><i data-feather="map-pin"></i> Jl. Ki Hajar Dewantara No.19, Jebres, Surakarta</p>
            <p><i data-feather="phone"></i> (+62) 271 666662</p>
            <p><i data-feather="mail"></i> info.solotechnopark@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-inner">
          <p>
            © 2026 <strong>Solo Technopark</strong>. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="footer-bottom-links">
            <Link to="/tentang">Kebijakan Privasi</Link>
            <span>•</span>
            <Link to="/tentang">Syarat & Ketentuan</Link>
            <span>•</span>
            <Link to="/kontak">Bantuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

