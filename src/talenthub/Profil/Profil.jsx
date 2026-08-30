import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Award,
  FileText,
  Bookmark,
  Send,
  Settings,
  Edit3,
  CheckCircle,
  Clock,
  Trash2,
  Plus,
  X,
  ExternalLink,
  Shield,
  Save,
  Check,
  Inbox,
  LogOut
} from "react-feather";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import LamarCard from "../../components/LamarCard";
import BreadCrumb from "../../components/BreadCrumb";
import jobsData from "../../data/JobList.json";
import "./Profil.css";

export default function Profil() {
  const [activeTab, setActiveTab] = useState("biodata");
  const [user, setUser] = useState({
    name: "Aditia Pradana",
    email: "aditia.talenta@gmail.com",
    role: "Frontend Developer & UI/UX Designer",
    phone: "081234567890",
    address: "Surakarta, Jawa Tengah",
    education: "Universitas Sebelas Maret (UNS)",
    major: "Informatika / Ilmu Komputer",
    graduationYear: "2024",
    bio: "Lulusan vokasi & sarjana bersemangat dalam pengembangan web modern, React ecosystem, dan perancangan antarmuka pengguna interaktif yang ramah pengguna.",
    skills: ["React.js", "JavaScript (ES6+)", "UI/UX Design", "Figma", "Tailwind CSS", "REST API", "Git & GitHub"],
    cvName: "CV_Aditia_Pradana_2025.pdf",
    avatar: "/alumni-1.jpg"
  });

  const [applications, setApplications] = useState([]);
  const [bookmarkedJobs, setBookmarkedJobs] = useState([]);
  const [selectedJobForModal, setSelectedJobForModal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveToast, setSaveToast] = useState("");
  const [newSkillInput, setNewSkillInput] = useState("");

  const navigate = useNavigate();

  // Load user data, applications, and bookmarks from localStorage
  useEffect(() => {
    window.scrollTo(0, 0);

    // User session
    const savedUser = JSON.parse(localStorage.getItem("stp_user") || "null");
    if (savedUser) {
      setUser((prev) => ({
        ...prev,
        ...savedUser,
        skills: savedUser.skills || prev.skills
      }));
    } else {
      // Default demo profile for seamless experience
      const defaultUser = {
        name: "Aditia Pradana",
        email: "aditia.talenta@gmail.com",
        role: "Frontend Developer & UI/UX Designer",
        phone: "081234567890",
        address: "Surakarta, Jawa Tengah",
        education: "Universitas Sebelas Maret (UNS)",
        major: "Informatika / Ilmu Komputer",
        graduationYear: "2024",
        bio: "Lulusan vokasi bersemangat dalam pengembangan web modern, React ecosystem, dan perancangan antarmuka interaktif.",
        skills: ["React.js", "JavaScript (ES6+)", "UI/UX Design", "Figma", "Tailwind CSS", "REST API", "Git & GitHub"],
        cvName: "CV_Aditia_Pradana_2025.pdf",
        avatar: "/alumni-1.jpg"
      };
      localStorage.setItem("stp_user", JSON.stringify(defaultUser));
    }

    // Applications
    const savedApps = JSON.parse(localStorage.getItem("stp_applications") || "[]");
    setApplications(savedApps);

    // Bookmarks
    const bookmarkIds = JSON.parse(localStorage.getItem("stp_bookmarks") || "[]");
    const bookmarked = jobsData.filter((j) => bookmarkIds.includes(j.id));
    setBookmarkedJobs(bookmarked);
  }, []);

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem("stp_user", JSON.stringify(user));
    setSaveToast("Perubahan profil berhasil disimpan!");
    setTimeout(() => setSaveToast(""), 3500);
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkillInput.trim() && !user.skills.includes(newSkillInput.trim())) {
      const updatedSkills = [...user.skills, newSkillInput.trim()];
      const updatedUser = { ...user, skills: updatedSkills };
      setUser(updatedUser);
      localStorage.setItem("stp_user", JSON.stringify(updatedUser));
      setNewSkillInput("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updatedSkills = user.skills.filter((s) => s !== skillToRemove);
    const updatedUser = { ...user, skills: updatedSkills };
    setUser(updatedUser);
    localStorage.setItem("stp_user", JSON.stringify(updatedUser));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      const updatedUser = { ...user, avatar: imageUrl };
      setUser(updatedUser);
      localStorage.setItem("stp_user", JSON.stringify(updatedUser));
      setSaveToast("Foto profil diperbarui!");
      setTimeout(() => setSaveToast(""), 3000);
    }
  };

  const handleRemoveBookmark = (jobId) => {
    const bookmarkIds = JSON.parse(localStorage.getItem("stp_bookmarks") || "[]");
    const updatedIds = bookmarkIds.filter((id) => id !== jobId);
    localStorage.setItem("stp_bookmarks", JSON.stringify(updatedIds));
    setBookmarkedJobs((prev) => prev.filter((j) => j.id !== jobId));
  };

  const handleApplyFromBookmark = (job) => {
    setSelectedJobForModal(job);
    setIsModalOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("stp_user");
    navigate("/login");
  };

  return (
    <div className="profile-page-wrapper">
      <Navbar />

      <main className="profile-main-container">
        <div className="profile-content-wrap">
          <BreadCrumb
            items={[
              { label: "Dashboard Talenta", path: "/profil" },
              { label: user.name }
            ]}
          />

          {saveToast && (
            <div className="profile-toast-banner">
              <Check size={18} /> {saveToast}
            </div>
          )}

          {/* Profile Hero Header Banner */}
          <div className="profile-hero-card">
            <div className="profile-hero-left">
              <div className="profile-avatar-wrapper">
                <img
                  src={user.avatar || "/img-daftar.png"}
                  alt={user.name}
                  className="profile-avatar-image"
                  onError={(e) => { e.target.src = "/img-daftar.png"; }}
                />
                <label className="avatar-upload-badge" title="Ganti Foto">
                  <Edit3 size={14} />
                  <input type="file" accept="image/*" onChange={handleAvatarUpload} />
                </label>
              </div>

              <div className="profile-hero-meta">
                <div className="name-verified-row">
                  <h1 className="profile-name-title">{user.name}</h1>
                  <span className="verified-talent-badge">
                    <Shield size={14} /> Terverifikasi STP
                  </span>
                </div>
                <p className="profile-role-title">{user.role}</p>
                <div className="profile-contact-chips">
                  <span><MapPin size={13} /> {user.address}</span>
                  <span><Mail size={13} /> {user.email}</span>
                  <span><Phone size={13} /> {user.phone}</span>
                </div>
              </div>
            </div>

            <div className="profile-hero-right">
              <button 
                className="btn-hero-quick-action"
                onClick={() => setActiveTab("biodata")}
              >
                <Edit3 size={15} /> Edit Data
              </button>
            </div>
          </div>

          {/* Tab Navigation Navigation */}
          <div className="profile-tabs-header">
            <button
              className={`profile-tab-btn ${activeTab === "biodata" ? "active" : ""}`}
              onClick={() => setActiveTab("biodata")}
            >
              <User size={16} /> Informasi Umum & Resume
            </button>
            <button
              className={`profile-tab-btn ${activeTab === "lamaran" ? "active" : ""}`}
              onClick={() => setActiveTab("lamaran")}
            >
              <Send size={16} /> Lamaran Saya 
              {applications.length > 0 && (
                <span className="tab-count-pill">{applications.length}</span>
              )}
            </button>
            <button
              className={`profile-tab-btn ${activeTab === "bookmarks" ? "active" : ""}`}
              onClick={() => setActiveTab("bookmarks")}
            >
              <Bookmark size={16} /> Lowongan Disimpan
              {bookmarkedJobs.length > 0 && (
                <span className="tab-count-pill">{bookmarkedJobs.length}</span>
              )}
            </button>
            <button
              className={`profile-tab-btn ${activeTab === "pengaturan" ? "active" : ""}`}
              onClick={() => setActiveTab("pengaturan")}
            >
              <Settings size={16} /> Pengaturan Akun
            </button>
          </div>

          {/* TAB 1: INFORMASI UMUM & RESUME */}
          {activeTab === "biodata" && (
            <div className="profile-tab-panel">
              <form onSubmit={handleSaveProfile} className="profile-form-grid">
                {/* Personal Info Section */}
                <div className="form-card-section">
                  <h3 className="section-title-sm"><User size={17} /> Data Pribadi</h3>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Nama Lengkap</label>
                      <input
                        type="text"
                        name="name"
                        value={user.name}
                        onChange={handleUserChange}
                        required
                      />
                    </div>
                    <div className="field-group">
                      <label>Headline Karir / Posisi</label>
                      <input
                        type="text"
                        name="role"
                        value={user.role}
                        onChange={handleUserChange}
                        placeholder="Contoh: UI/UX Designer | React Developer"
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Email</label>
                      <input
                        type="email"
                        name="email"
                        value={user.email}
                        onChange={handleUserChange}
                        required
                      />
                    </div>
                    <div className="field-group">
                      <label>No. WhatsApp</label>
                      <input
                        type="tel"
                        name="phone"
                        value={user.phone}
                        onChange={handleUserChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label>Domisili Saat Ini</label>
                    <input
                      type="text"
                      name="address"
                      value={user.address}
                      onChange={handleUserChange}
                      placeholder="Surakarta, Jawa Tengah"
                    />
                  </div>

                  <div className="field-group">
                    <label>Tentang Saya (Ringkasan Profil)</label>
                    <textarea
                      name="bio"
                      rows="4"
                      value={user.bio}
                      onChange={handleUserChange}
                      placeholder="Jelaskan pengalaman singkat, motivasi, dan keahlian unggulan Anda..."
                    ></textarea>
                  </div>
                </div>

                {/* Education Section */}
                <div className="form-card-section">
                  <h3 className="section-title-sm"><Award size={17} /> Riwayat Pendidikan</h3>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Institusi / Universitas</label>
                      <input
                        type="text"
                        name="education"
                        value={user.education}
                        onChange={handleUserChange}
                        placeholder="Universitas / Politeknik / SMK"
                      />
                    </div>
                    <div className="field-group">
                      <label>Jurusan / Program Studi</label>
                      <input
                        type="text"
                        name="major"
                        value={user.major}
                        onChange={handleUserChange}
                        placeholder="Teknik Informatika, dsb."
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label>Tahun Kelulusan</label>
                    <input
                      type="text"
                      name="graduationYear"
                      value={user.graduationYear}
                      onChange={handleUserChange}
                      placeholder="2024"
                    />
                  </div>
                </div>

                {/* Skills Section */}
                <div className="form-card-section">
                  <h3 className="section-title-sm"><Briefcase size={17} /> Keahlian & Skill Utama</h3>
                  <div className="skills-badge-container">
                    {user.skills?.map((skill, idx) => (
                      <span key={idx} className="skill-pill-tag">
                        {skill}
                        <button
                          type="button"
                          className="btn-remove-skill"
                          onClick={() => handleRemoveSkill(skill)}
                          title="Hapus Skill"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="add-skill-bar">
                    <input
                      type="text"
                      placeholder="Tambah keahlian baru (contoh: TypeScript, Next.js...)"
                      value={newSkillInput}
                      onChange={(e) => setNewSkillInput(e.target.value)}
                    />
                    <button type="button" className="btn-add-skill-item" onClick={handleAddSkill}>
                      <Plus size={15} /> Tambah
                    </button>
                  </div>
                </div>

                {/* CV Documents Section */}
                <div className="form-card-section">
                  <h3 className="section-title-sm"><FileText size={17} /> Dokumen Curriculum Vitae (CV)</h3>
                  <div className="cv-preview-box">
                    <div className="cv-file-icon">
                      <FileText size={28} />
                    </div>
                    <div className="cv-file-details">
                      <strong>{user.cvName}</strong>
                      <span>Terakhir diperbarui: 28 Agustus 2025</span>
                    </div>
                    <label className="btn-replace-cv">
                      Ganti CV
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => {
                          if (e.target.files[0]) {
                            const updatedUser = { ...user, cvName: e.target.files[0].name };
                            setUser(updatedUser);
                            localStorage.setItem("stp_user", JSON.stringify(updatedUser));
                            setSaveToast("File CV berhasil diperbarui!");
                            setTimeout(() => setSaveToast(""), 3000);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="form-submit-row">
                  <button type="submit" className="btn-save-profile-master">
                    <Save size={16} /> Simpan Perubahan Profil
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: LAMARAN SAYA */}
          {activeTab === "lamaran" && (
            <div className="profile-tab-panel">
              <div className="tab-panel-header">
                <h3>Riwayat & Status Lamaran Kerja</h3>
                <p>Pantau proses seleksi lowongan yang telah Anda kirimkan ke perusahaan mitra.</p>
              </div>

              {applications.length === 0 ? (
                <div className="empty-tab-state">
                  <div className="empty-tab-icon">
                    <Inbox size={42} />
                  </div>
                  <h4>Belum Ada Lamaran yang Dikirim</h4>
                  <p>Anda belum mengirimkan lamaran pekerjaan. Jelajahi lowongan yang tersedia dan mulai langkah karir Anda sekarang.</p>
                  <Link to="/caripekerjaan" className="btn-empty-action">
                    Jelajahi Lowongan Kerja <ExternalLink size={15} />
                  </Link>
                </div>
              ) : (
                <div className="applications-list-grid">
                  {applications.map((app) => (
                    <div key={app.id} className="application-tracking-card">
                      <div className="app-card-header">
                        <div>
                          <h4 className="app-position-title">{app.posisi}</h4>
                          <span className="app-company-name">{app.perusahaan} • {app.lokasi}</span>
                        </div>
                        <span className={`status-badge-chip ${app.status?.toLowerCase()}`}>
                          <Clock size={13} /> {app.status || "Terkirim"}
                        </span>
                      </div>

                      <div className="app-details-row">
                        <div className="app-detail-item">
                          <small>Tanggal Kirim</small>
                          <strong>{app.appliedAt}</strong>
                        </div>
                        <div className="app-detail-item">
                          <small>Dokumen CV</small>
                          <span>{app.applicant?.cvFileName || "CV.pdf"}</span>
                        </div>
                      </div>

                      <div className="app-card-footer">
                        <Link to={`/pekerjaan/${app.jobId}`} className="btn-view-job-link">
                          Lihat Detail Lowongan <ExternalLink size={14} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: LOWONGAN DISIMPAN */}
          {activeTab === "bookmarks" && (
            <div className="profile-tab-panel">
              <div className="tab-panel-header">
                <h3>Lowongan Pekerjaan Tersimpan</h3>
                <p>Daftar posisi yang Anda simpan untuk dilamar di kemudian hari.</p>
              </div>

              {bookmarkedJobs.length === 0 ? (
                <div className="empty-tab-state">
                  <div className="empty-tab-icon">
                    <Bookmark size={42} />
                  </div>
                  <h4>Belum Ada Lowongan Disimpan</h4>
                  <p>Simpan lowongan menarik dengan mengklik ikon bookmark pada daftar pekerjaan.</p>
                  <Link to="/caripekerjaan" className="btn-empty-action">
                    Cari Lowongan Kerja <ExternalLink size={15} />
                  </Link>
                </div>
              ) : (
                <div className="bookmarked-jobs-grid">
                  {bookmarkedJobs.map((job) => (
                    <div key={job.id} className="bookmark-job-card">
                      <div className="bookmark-card-top">
                        <div className="bookmark-logo-box">
                          {job.logoUrl ? (
                            <img src={job.logoUrl} alt={job.perusahaan} />
                          ) : (
                            <span>{job.perusahaan?.[0] || "STP"}</span>
                          )}
                        </div>
                        <div className="bookmark-card-title-block">
                          <h4 className="bookmark-job-role">{job.posisi}</h4>
                          <span className="bookmark-job-comp">{job.perusahaan} • {job.lokasi}</span>
                        </div>
                        <button
                          className="btn-trash-bookmark"
                          onClick={() => handleRemoveBookmark(job.id)}
                          title="Hapus dari Simpanan"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="bookmark-card-meta">
                        <span className="meta-chip">{job.status_kepegawaian}</span>
                        <span className="meta-chip">{job.tipe_kerja}</span>
                        <span className="meta-chip salary">{job.gaji}</span>
                      </div>

                      <div className="bookmark-card-actions">
                        <Link to={`/pekerjaan/${job.id}`} className="btn-bookmark-detail">
                          Detail
                        </Link>
                        <button
                          className="btn-bookmark-apply"
                          onClick={() => handleApplyFromBookmark(job)}
                        >
                          Lamar Cepat
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PENGATURAN AKUN */}
          {activeTab === "pengaturan" && (
            <div className="profile-tab-panel">
              <div className="settings-cards-list">
                <div className="settings-card">
                  <h4>Keamanan & Kata Sandi</h4>
                  <p>Kelola kata sandi akun untuk menjaga keamanan data lamaran Anda.</p>
                  <div className="settings-fields-group">
                    <div className="field-group">
                      <label>Kata Sandi Lama</label>
                      <input type="password" placeholder="••••••••" />
                    </div>
                    <div className="field-group">
                      <label>Kata Sandi Baru</label>
                      <input type="password" placeholder="Minimal 8 karakter" />
                    </div>
                    <button
                      type="button"
                      className="btn-save-settings"
                      onClick={() => {
                        setSaveToast("Kata sandi berhasil diperbarui!");
                        setTimeout(() => setSaveToast(""), 3000);
                      }}
                    >
                      Perbarui Kata Sandi
                    </button>
                  </div>
                </div>

                <div className="settings-card">
                  <h4>Preferensi Notifikasi</h4>
                  <div className="toggle-setting-row">
                    <div>
                      <strong>Notifikasi Status Lamaran</strong>
                      <p>Kirim email saat rekruter meninjau atau memperbarui status lamaran Anda.</p>
                    </div>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="toggle-setting-row">
                    <div>
                      <strong>Rekomendasi Lowongan Mingguan</strong>
                      <p>Terima rangkuman lowongan terbaru sesuai industri yang Anda minati.</p>
                    </div>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>

                <div className="settings-card danger-card">
                  <h4>Sesi & Logout</h4>
                  <p>Keluar dari sesi akun saat ini pada perangkat ini.</p>
                  <button type="button" className="btn-logout-danger" onClick={handleLogout}>
                    <LogOut size={16} /> Keluar dari Akun
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal Lamar dari Bookmark */}
      <LamarCard
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={selectedJobForModal}
      />

      <Footer />
    </div>
  );
}