import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Mail,
  Lock,
  User,
  CheckCircle,
  AlertCircle
} from "react-feather";
import "./Registrasi.css";

export default function Registrasi() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    if (formData.password.length < 6) {
      setErrorMessage("Kata sandi minimal 6 karakter.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Konfirmasi kata sandi tidak cocok!");
      return;
    }

    if (!formData.agree) {
      setErrorMessage("Anda harus menyetujui Syarat & Kebijakan Privasi.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const newUser = {
        name: formData.name,
        email: formData.email,
        role: "Talenta Baru Terdaftar",
        phone: "0812-xxxx-xxxx",
        address: "Surakarta, Jawa Tengah",
        education: "Pendidikan Terakhir",
        major: "Jurusan / Keahlian",
        skills: ["Pencari Kerja"],
        avatar: "/img-daftar.png"
      };

      localStorage.setItem("stp_user", JSON.stringify(newUser));
      setIsLoading(false);
      navigate("/profil");
    }, 600);
  };

  return (
    <div className="auth-split-layout">
      {/* Left Panel Showcase */}
      <div className="auth-showcase-panel">
        <div className="auth-showcase-overlay">
          {/* Top Brand Header */}
          <div className="auth-showcase-top">
            <div className="auth-brand-badge">
              <img src="/logo-stp.png" alt="Solo Technopark" className="auth-logo-img" />
              <span>TalentHub STP</span>
            </div>
            <span className="auth-pill-tag">Kawasan Sains & Teknologi</span>
          </div>

          {/* Main Visual & Text Showcase */}
          <div className="auth-showcase-content">
            <div className="auth-text-header">
              <h2 className="auth-showcase-title">
                Mulai Karir Profesional Anda Bersama Solo Technopark
              </h2>
              <p className="auth-showcase-desc">
                Daftarkan diri Anda untuk akses ratusan lowongan kerja BUMN, perusahaan multinasional, dan pelatihan kejuruan terstandar.
              </p>
            </div>

            {/* Prominent STP Image Hero with Floating Badges */}
            <div className="auth-stp-visual-wrapper">
              <img
                src="/stp-image.png"
                alt="Kawasan Solo Technopark"
                className="auth-stp-img"
              />

              <div className="auth-float-pill float-pill-left">
                <CheckCircle size={15} className="float-pill-icon" />
                <div>
                  <strong>250+ Mitra Industri</strong>
                  <small>BUMN & Multinasional</small>
                </div>
              </div>

              <div className="auth-float-pill float-pill-right">
                <CheckCircle size={15} className="float-pill-icon" />
                <div>
                  <strong>Sertifikasi Resmi</strong>
                  <small>Standar Industri Global</small>
                </div>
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
            <h1 className="auth-main-title">Daftar Akun Baru</h1>
            <p className="auth-sub-desc">
              Lengkapi informasi di bawah untuk membuat profil pencari kerja di TalentHub.
            </p>
          </div>

          {errorMessage && (
            <div className="auth-error-banner">
              <AlertCircle size={16} /> {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-inner-form">
            <div className="auth-field-group">
              <label>Nama Lengkap</label>
              <div className="auth-input-wrapper">
                <User size={18} className="input-affix-icon" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap Anda"
                  required
                />
              </div>
            </div>

            <div className="auth-field-group">
              <label>Alamat Email</label>
              <div className="auth-input-wrapper">
                <Mail size={18} className="input-affix-icon" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@domain.com"
                  required
                />
              </div>
            </div>

            <div className="form-grid-2-auth">
              <div className="auth-field-group">
                <label>Kata Sandi</label>
                <div className="auth-input-wrapper">
                  <Lock size={18} className="input-affix-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min. 6 karakter"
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

              <div className="auth-field-group">
                <label>Konfirmasi Sandi</label>
                <div className="auth-input-wrapper">
                  <Lock size={18} className="input-affix-icon" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Ulangi sandi"
                    required
                  />
                  <button
                    type="button"
                    className="btn-toggle-eye"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="Toggle Confirm Password"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="auth-checkbox-row">
              <label className="custom-check-label">
                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                />
                <span>
                  Saya menyetujui <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Kebijakan Privasi & Syarat Ketentuan Layanan Solo Technopark melindungi kerahasiaan data pencari kerja."); }}>Syarat & Kebijakan Privasi</a> TalentHub STP
                </span>
              </label>
            </div>

            <button type="submit" className="btn-auth-submit" disabled={isLoading}>
              {isLoading ? "Mendaftarkan Akun..." : "Daftar Akun Sekarang"}
            </button>

            <div className="auth-divider">
              <span>atau daftar dengan</span>
            </div>

            <div className="auth-social-buttons">
              <button
                type="button"
                className="btn-social-item"
                onClick={() => {
                  localStorage.setItem("stp_user", JSON.stringify({
                    name: "Google Talent Member",
                    email: "member.google@gmail.com",
                    role: "Talenta Digital STP",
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
                    name: "Apple Talent Member",
                    email: "member.apple@icloud.com",
                    role: "Talenta Digital STP",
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
              Sudah memiliki akun TalentHub?{" "}
              <Link to="/login" className="auth-accent-link">
                Masuk Disini
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
