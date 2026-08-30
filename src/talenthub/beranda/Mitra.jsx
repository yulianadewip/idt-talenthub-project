import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowRight, Shield } from "react-feather";
import "./css/Mitra.css";

export default function Mitra() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const mitraList = [
    { nama: "Bank Mandiri", logo: "/mandiri.png" },
    { nama: "Bank Jateng", logo: "/bankjateng.png" },
    { nama: "Bank BNI", logo: "/bni.png" },
    { nama: "Gojek Indonesia", logo: "/gojek.png" },
    { nama: "PT Telkom Indonesia", logo: "/telkom.png" },
    { nama: "Shopee Indonesia", logo: "/shopee.png" },
    { nama: "Bukalapak", logo: "/bukalapak.png" },
    { nama: "Tokopedia", logo: "/tokopedia.png" },
  ];

  return (
    <section className="mitra-section">
      <div className="container-custom">
        <div className="mitra-header" data-aos="fade-up">
          <span className="section-pill">Jaringan Ekosistem</span>
          <h2 className="section-title">Dipercaya Oleh 250+ Perusahaan & Mitra Strategis</h2>
          <p className="section-subtitle">
            Talenta Solo Technopark telah terserap di berbagai instansi BUMN, unicorn teknologi, multinasional, dan industri manufaktur terkemuka.
          </p>
        </div>

        <div className="mitra-grid" data-aos="fade-up" data-aos-delay="150">
          {mitraList.map((mitra, index) => (
            <div key={index} className="mitra-card">
              <img
                src={mitra.logo}
                alt={mitra.nama}
                className="mitra-logo"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML = `<span class="mitra-fallback-name">${mitra.nama}</span>`;
                }}
              />
            </div>
          ))}
        </div>

        <div className="mitra-cta-box" data-aos="zoom-in" data-aos-delay="250">
          <div className="mitra-cta-badge">
            <Shield size={20} className="shield-icon" />
            <span>Seluruh mitra dan lowongan melewati kurasi dan verifikasi resmi Solo Technopark.</span>
          </div>

          <Link to="/caripekerjaan" className="btn-mitra-explore">
            Jelajahi Peluang Karir <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

