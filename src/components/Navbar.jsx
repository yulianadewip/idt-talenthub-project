import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { User, Menu, X, LogOut, ChevronDown, Bookmark, Briefcase } from "react-feather";
import "./css/Navbar.css";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check logged in user from localStorage
    const savedUser = localStorage.getItem("stp_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("stp_user");
    setUser(null);
    setUserDropdownOpen(false);
    navigate("/login");
  };

  return (
    <nav className={`stp-navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">
        {/* Brand Logo */}
        <Link to="/" className="nav-brand">
          <img src="/logo-stp.png" alt="Solo Technopark" className="nav-logo-img" />
          <div className="brand-text">
            <span className="brand-title">Talent<span className="brand-accent">Hub</span></span>
            <span className="brand-sub">Solo Technopark</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="nav-links-pill">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Beranda
          </NavLink>
          <NavLink to="/caripekerjaan" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Cari Pekerjaan
          </NavLink>
          <NavLink to="/tentang" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Tentang
          </NavLink>
          <NavLink to="/kontak" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Kontak
          </NavLink>
        </div>

        {/* Right Section / Auth Button */}
        <div className="nav-actions">
          {user ? (
            <div className="user-profile-menu">
              <button 
                className="user-btn" 
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-expanded={userDropdownOpen}
              >
                <div className="user-avatar-small">
                  {user.photo ? (
                    <img src={user.photo} alt={user.name} />
                  ) : (
                    <User size={16} />
                  )}
                </div>
                <span className="user-name-display">{user.name?.split(" ")[0] || "Akun"}</span>
                <ChevronDown size={14} className={`dropdown-arrow ${userDropdownOpen ? "rotate" : ""}`} />
              </button>

              {userDropdownOpen && (
                <div className="user-dropdown-card">
                  <div className="dropdown-user-header">
                    <strong>{user.name || "Talenta STP"}</strong>
                    <small>{user.email || "user@example.com"}</small>
                  </div>
                  <hr className="dropdown-divider" />
                  <Link to="/profil" className="dropdown-item">
                    <User size={16} /> Profil Saya
                  </Link>
                  <Link to="/profil?tab=lamaran" className="dropdown-item">
                    <Briefcase size={16} /> Lamaran Saya
                  </Link>
                  <Link to="/profil?tab=bookmark" className="dropdown-item">
                    <Bookmark size={16} /> Lowongan Tersimpan
                  </Link>
                  <hr className="dropdown-divider" />
                  <button onClick={handleLogout} className="dropdown-item logout-item">
                    <LogOut size={16} /> Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons-group">
              <Link to="/login" className="btn-nav-login">
                Masuk
              </Link>
              <Link to="/registrasi" className="btn-nav-register">
                Daftar
              </Link>
            </div>
          )}

          {/* Mobile Hamburger Toggle */}
          <button 
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "mobile-nav-link active" : "mobile-nav-link")}>
            Beranda
          </NavLink>
          <NavLink to="/caripekerjaan" className={({ isActive }) => (isActive ? "mobile-nav-link active" : "mobile-nav-link")}>
            Cari Pekerjaan
          </NavLink>
          <NavLink to="/tentang" className={({ isActive }) => (isActive ? "mobile-nav-link active" : "mobile-nav-link")}>
            Tentang Kami
          </NavLink>
          <NavLink to="/kontak" className={({ isActive }) => (isActive ? "mobile-nav-link active" : "mobile-nav-link")}>
            Kontak
          </NavLink>

          <hr className="mobile-divider" />

          {user ? (
            <div className="mobile-user-section">
              <Link to="/profil" className="mobile-nav-link highlight">
                <User size={18} /> Profil ({user.name})
              </Link>
              <button onClick={handleLogout} className="mobile-logout-btn">
                <LogOut size={18} /> Keluar
              </button>
            </div>
          ) : (
            <div className="mobile-auth-buttons">
              <Link to="/login" className="btn-nav-login full">Masuk</Link>
              <Link to="/registrasi" className="btn-nav-register full">Daftar Sekarang</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

