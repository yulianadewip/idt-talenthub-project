import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import feather from "feather-icons";
import "./css/KategoriPekerjaan.css";
import kategoriList from "../../data/KategoriList.json";
import jobList from "../../data/JobList.json";

export default function KategoriPekerjaan() {
  const navigate = useNavigate();

  useEffect(() => {
    feather.replace();
  }, []);

  const handleCategoryClick = (kategori) => {
    navigate(`/caripekerjaan?industri=${encodeURIComponent(kategori.industri || "")}`);
  };

  // Compute live job count per category
  const getJobCount = (kategori) => {
    const count = jobList.filter((j) => {
      const ind = j.industri?.toLowerCase() || "";
      const target = (kategori.industri || kategori.id).toLowerCase();
      return ind.includes(target) || target.includes(ind);
    }).length;
    return count > 0 ? count : kategori.jumlah;
  };

  return (
    <section className="section-kategori">
      <div className="kategori-container">
        <div className="section-header-centered">
          <span className="section-pill">Kategori Pilihan</span>
          <h2 className="section-title">Satu Platform, Banyak Peluang Karir 🚀</h2>
          <p className="section-subtitle">
            Jelajahi berbagai bidang karir terpopuler yang paling banyak dicari oleh mitra industri Solo Technopark.
          </p>
        </div>

        <div className="container-kategori-grid">
          {kategoriList.map((kategori) => (
            <div 
              key={kategori.id} 
              className="kategori-card"
              onClick={() => handleCategoryClick(kategori)}
              role="button"
              tabIndex={0}
            >
              <div className="icon-kategori-box">
                <i data-feather={kategori.icon || "briefcase"}></i>
              </div>

              <div className="kategori-info-text">
                <h3 className="kategori-nama">{kategori.nama}</h3>
                <span className="kategori-posisi">
                  {getJobCount(kategori)} Posisi Tersedia
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

