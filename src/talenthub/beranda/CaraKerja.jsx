import React, { useEffect } from "react";
import feather from "feather-icons";
import "./css/CaraKerja.css";

export default function CaraKerja() {
  useEffect(() => {
    feather.replace();
  }, []);

  return (
    <section className="section-cara-kerja">
      <div className="cara-kerja-container">
        <div className="section-header-centered">
          <span className="section-pill">Langkah Mudah</span>
          <h2 className="section-title">Cara Kerja TalentHub</h2>
          <p className="section-subtitle">
            Hubungkan talenta vokasi terbaik dengan lowongan kerja impian dalam tiga langkah mudah, cepat, dan terpercaya.
          </p>
        </div>

        <div className="steps-grid">
          {/* Step 1 */}
          <div className="step-card">
            <div className="step-number-badge">01</div>
            <div className="step-icon-hexagon">
              <i data-feather="file-text"></i>
            </div>
            <h3 className="step-title">Daftar & Lengkapi Profil</h3>
            <p className="step-description">
              Buat akun talenta, unggah CV/Portofolio, dan cantumkan keahlian serta riwayat pendidikan Anda.
            </p>
          </div>

          {/* Step 2 */}
          <div className="step-card featured">
            <div className="step-number-badge">02</div>
            <div className="step-icon-hexagon">
              <i data-feather="search"></i>
            </div>
            <h3 className="step-title">Jelajahi & Pilih Lowongan</h3>
            <p className="step-description">
              Gunakan filter cerdas berdasarkan industri, lokasi, dan gaji untuk menemukan posisi yang paling tepat.
            </p>
          </div>

          {/* Step 3 */}
          <div className="step-card">
            <div className="step-number-badge">03</div>
            <div className="step-icon-hexagon">
              <i data-feather="check-circle"></i>
            </div>
            <h3 className="step-title">Lamar & Diterima Kerja</h3>
            <p className="step-description">
              Kirim lamaran cepat, pantau status seleksi secara real-time, dan mulai langkah karir profesional Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}