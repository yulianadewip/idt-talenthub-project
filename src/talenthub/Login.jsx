import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Mail,
  Lock,
  CheckCircle,
  AlertCircle
} from "react-feather";
import "./Login.css";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    setTimeout(() => {
      // Extract username from email
      const namePart = formData.email.split("@")[0].replace(/[._]/g, " ");
      const formattedName = namePart
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

      const existingUser = JSON.parse(localStorage.getItem("stp_user") || "null");
      const loggedUser = {
        name: existingUser?.name || formattedName || "Talenta Solo Technopark",
        email: formData.email,
        role: existingUser?.role || "Talenta Profesional",
        phone: existingUser?.phone || "0812-3456-7890",
        address: existingUser?.address || "Surakarta, Jawa Tengah",
        education: existingUser?.education || "Universitas Sebelas Maret (UNS)",
        major: existingUser?.major || "Informatika / Vokasi",
        skills: existingUser?.skills || ["Web Development", "UI/UX Design", "Communication"],
        avatar: existingUser?.avatar || "/alumni-1.jpg"
      };

      localStorage.setItem("stp_user", JSON.stringify(loggedUser));
      setIsLoading(false);
      navigate("/profil");
    }, 600);
  };

  return (
    <div className="auth-split-layout">
      {/* Left Panel Showcase */}
      <div className="auth-showcase-panel">
        <div className="auth-showcase-overlay">
          <div className="auth-brand-badge">
            <img src="/logo-stp.png" alt="Solo Technopark" className="auth-logo-img" />
            <span>TalentHub STP</span>
          </div>

          <div className="auth-showcase-content">
            <span className="auth-pill-tag">Gerbang Karir Digital</span>
            <h2 className="auth-showcase-title">
              Kembangkan Potensi & Bangun Karir Profesional Bersama Solo Technopark
            </h2>
            <p className="auth-showcase-desc">
              Satu akun terpadu untuk mengakses layanan bursa kerja, sertifikasi vokasi, inkubasi teknologi, dan jejaring industri terkemuka.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature-item">
                <CheckCircle size={18} className="feat-icon" />
                <span>250+ Perusahaan Mitra & BUMN Terpercaya</span>
              </div>
              <div className="auth-feature-item">
                <CheckCircle size={18} className="feat-icon" />
                <span>Pelacakan Status Lamaran Real-time</span>
              </div>
              <div className="auth-feature-item">
                <CheckCircle size={18} className="feat-icon" />
                <span>Program Sertifikasi & Pelatihan Terstandar</span>
              </div>
            </div>
          </div>

          <div className="auth-showcase-footer">
            <small>© 2025 Solo Technopark • Kawasan Sains & Teknologi Kota Surakarta</small>
          </div>
        </div>
      </div>

      {/* Right Panel Form */}
      <div className="auth-form-panel">
        <div className="auth-card-container">
          <Link to="/" className="btn-back-home">
            <ArrowLeft size={16} /> Kembali ke Beranda
          </Link>

          <div className="auth-header-text">
            <h1 className="auth-main-title">Masuk ke Akun</h1>
            <p className="auth-sub-desc">
              Selamat datang kembali! Silakan masukkan email dan kata sandi Anda.
            </p>
          </div>

          {errorMessage && (
            <div className="auth-error-banner">
              <AlertCircle size={16} /> {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-inner-form">
            <div className="auth-field-group">
              <label>Alamat Email</label>
              <div className="auth-input-wrapper">
                <Mail size={18} className="input-affix-icon" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contoh@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="auth-field-group">
              <div className="label-flex-row">
                <label>Kata Sandi</label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Fitur reset sandi: link verifikasi akan dikirim ke email terdaftar Anda."); }} className="forgot-link">
                  Lupa Sandi?
                </a>
              </div>
              <div className="auth-input-wrapper">
                <Lock size={18} className="input-affix-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Masukkan kata sandi"
                  required
                />
                <button
                  type="button"
                  className="btn-toggle-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle Password"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="auth-checkbox-row">
              <label className="custom-check-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Ingat saya di perangkat ini</span>
              </label>
            </div>

            <button type="submit" className="btn-auth-submit" disabled={isLoading}>
              {isLoading ? "Memproses Masuk..." : "Masuk Sekarang"}
            </button>

            <div className="auth-divider">
              <span>atau masuk dengan</span>
            </div>

            <div className="auth-social-buttons">
              <button
                type="button"
                className="btn-social-item"
                onClick={() => {
                  localStorage.setItem("stp_user", JSON.stringify({
                    name: "Google Talent User",
                    email: "talent.user@gmail.com",
                    role: "Software Engineer",
                    address: "Surakarta, Jawa Tengah"
                  }));
                  navigate("/profil");
                }}
              >
                <img src="/google-icon.png" alt="Google" onError={(e) => { e.target.style.display = "none"; }} />
                <span>Google</span>
              </button>
              <button
                type="button"
                className="btn-social-item"
                onClick={() => {
                  localStorage.setItem("stp_user", JSON.stringify({
                    name: "Apple Talent User",
                    email: "talent.apple@icloud.com",
                    role: "Product Designer",
                    address: "Surakarta, Jawa Tengah"
                  }));
                  navigate("/profil");
                }}
              >
                <img src="/apple-icon.png" alt="Apple" onError={(e) => { e.target.style.display = "none"; }} />
                <span>Apple ID</span>
              </button>
            </div>

            <p className="auth-footer-prompt">
              Belum memiliki akun TalentHub?{" "}
              <Link to="/registrasi" className="auth-accent-link">
                Daftar Akun Baru
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
