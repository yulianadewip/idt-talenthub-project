import React from "react";
import "./css/Header.css";

export default function Header({ totalJobs = 0 }) {
  return (
    <div className="header-caripekerjaan-section">
      <div className="header-caripekerjaan-container">
        <div className="header-caripekerjaan-left">
          <img src="/talenthub2.png" alt="TalentHub STP" className="header-hero-img" />
        </div> 
        <div className="header-caripekerjaan-right">
          <span className="section-pill">Eksplorasi Karir</span>
          <h1 className="header-title">Temukan Pekerjaan Impian Anda</h1>
          <p className="header-desc">
            Pilih dari puluhan peluang karir terverifikasi yang sesuai dengan keahlian, minat, dan jenjang pengalaman Anda.
          </p>
          <div className="header-stat-badge">
            <strong>{totalJobs}</strong> Lowongan Kerja Aktif Siap Dilamar
          </div>
        </div> 
      </div>
    </div>
  );
}