import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Share2,
  Bookmark,
  CheckCircle,
  Shield,
  Users,
  Star,
  ChevronRight,
  Layers,
  Clock,
  ExternalLink,
  Award,
  Check
} from "react-feather";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LamarCard from "./LamarCard";
import BreadCrumb from "./BreadCrumb";
import jobDataRaw from "../data/JobList.json";
import CompanyInfo from "../data/CompanyInfo.json";
import "./css/DetailPekerjaan.css";

export default function DetailPekerjaan({ jobs }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isBookmarkActive, setBookmarkActive] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);

  const data = jobs ?? jobDataRaw;
  const job = data.find((j) => String(j.id) === String(id));

  // Sync bookmark state with localStorage
  useEffect(() => {
    window.scrollTo(0, 0);
    const bookmarks = JSON.parse(localStorage.getItem("stp_bookmarks") || "[]");
    if (job) {
      setBookmarkActive(bookmarks.includes(job.id));
    }
  }, [id, job]);

  if (!job) {
    return (
      <div className="detail-page-layout">
        <Navbar />
        <div className="detail-empty-container">
          <h2>Pekerjaan Tidak Ditemukan</h2>
          <p>Lowongan kerja yang Anda cari mungkin sudah ditutup atau tidak tersedia.</p>
          <Link to="/caripekerjaan" className="btn-back-jobs">
            Kembali ke Daftar Lowongan
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const toggleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem("stp_bookmarks") || "[]");
    let updated;
    if (bookmarks.includes(job.id)) {
      updated = bookmarks.filter((item) => item !== job.id);
      setBookmarkActive(false);
    } else {
      updated = [...bookmarks, job.id];
      setBookmarkActive(true);
    }
    localStorage.setItem("stp_bookmarks", JSON.stringify(updated));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareToast(true);
    setTimeout(() => {
      setShowShareToast(false);
    }, 3000);
  };

  // Cari loker serupa berdasarkan industri, tipe kerja, atau status kepegawaian
  const relatedJobs = data
    .filter((r) => r.id !== job.id)
    .filter((r) => r.industri === job.industri || r.tipe_kerja === job.tipe_kerja || r.level === job.level)
    .slice(0, 4);

  // Cari detail profil perusahaan
  const companyDetail = CompanyInfo.find(
    (c) => c.perusahaan.toLowerCase() === job.perusahaan.toLowerCase()
  );

  const handleApplyClick = () => {
    const user = localStorage.getItem("stp_user");
    if (!user) {
      navigate("/login");
      return;
    }
    setModalOpen(true);
  };

  return (
    <div className="detail-page-layout">
      <Navbar />

      <main className="detail-main-content">
        <div className="detail-container">
          <BreadCrumb
            items={[
              { label: "Cari Lowongan", path: "/caripekerjaan" },
              { label: job.industri, path: `/caripekerjaan?industri=${encodeURIComponent(job.industri)}` },
              { label: job.posisi }
            ]}
          />

          {showShareToast && (
            <div className="share-toast-banner">
              <Check size={16} /> Link lowongan berhasil disalin ke clipboard!
            </div>
          )}

          <div className="detail-layout-grid">
            {/* Main Column */}
            <div className="detail-left-column">
              {/* Job Header Card */}
              <div className="detail-header-card">
                <div className="header-primary-row">
                  <div className="header-company-logo">
                    {job.logoUrl ? (
                      <img src={job.logoUrl} alt={job.perusahaan} />
                    ) : (
                      <div className="logo-placeholder">{job.perusahaan?.[0] ?? "STP"}</div>
                    )}
                  </div>

                  <div className="header-title-block">
                    <span className="industry-pill">{job.industri}</span>
                    <h1 className="job-headline">{job.posisi}</h1>
                    <div className="company-verified-row">
                      <span className="company-name-text">{job.perusahaan}</span>
                      {job.companyVerified && (
                        <span className="verified-badge-inline">
                          <CheckCircle size={15} /> Terverifikasi STP
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="header-action-buttons">
                    <button
                      className={`btn-action-icon ${isBookmarkActive ? "active" : ""}`}
                      onClick={toggleBookmark}
                      title={isBookmarkActive ? "Hapus dari Simpanan" : "Simpan Lowongan"}
                    >
                      <Bookmark size={18} />
                    </button>
                    <button
                      className="btn-action-icon"
                      onClick={handleShare}
                      title="Salin Link Lowongan"
                    >
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Meta Highlights Row */}
                <div className="job-meta-highlights">
                  <div className="meta-highlight-item">
                    <Briefcase size={16} />
                    <span>{job.status_kepegawaian}</span>
                  </div>
                  <div className="meta-highlight-item">
                    <MapPin size={16} />
                    <span>{job.tipe_kerja} • {job.lokasi}</span>
                  </div>
                  <div className="meta-highlight-item">
                    <Layers size={16} />
                    <span>Min. {job.minimal_pendidikan}</span>
                  </div>
                  <div className="meta-highlight-item salary-highlight">
                    <DollarSign size={16} />
                    <span>{job.gaji}</span>
                  </div>
                </div>

                <div className="header-apply-bar">
                  <div className="deadline-notice">
                    <Clock size={15} />
                    <span>Batas Pendaftaran: <strong>{job.deadline}</strong> ({job.recruiterLastAccess})</span>
                  </div>
                  <button className="btn-primary-apply" onClick={handleApplyClick}>
                    Lamar Cepat Sekarang
                  </button>
                </div>
              </div>

              {/* Job Body Card */}
              <div className="detail-body-card">
                <div className="detail-section">
                  <h3 className="section-heading">Deskripsi Pekerjaan</h3>
                  <ul className="bullet-list">
                    {job.detail?.deskripsi?.length > 0 ? (
                      job.detail.deskripsi.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))
                    ) : (
                      <li>Bertanggung jawab menyelesaikan tugas teknis dan operasional sesuai standar perusahaan.</li>
                    )}
                  </ul>
                </div>

                <div className="detail-section">
                  <h3 className="section-heading">Kualifikasi & Persyaratan</h3>
                  <ul className="bullet-list">
                    {job.detail?.kualifikasi?.length > 0 ? (
                      job.detail.kualifikasi.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))
                    ) : (
                      <li>Pendidikan dan pengalaman relevan dengan bidang kerja terkait.</li>
                    )}
                  </ul>
                </div>

                {job.detail?.nilai_tambah?.length > 0 && (
                  <div className="detail-section">
                    <h3 className="section-heading">Nilai Tambah (Preferred)</h3>
                    <ul className="bullet-list positive">
                      {job.detail.nilai_tambah.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="detail-section">
                  <h3 className="section-heading">Lokasi & Penempatan Kerja</h3>
                  <div className="placement-box">
                    <MapPin size={18} className="map-pin-icon" />
                    <div>
                      <strong>Penempatan:</strong> {job.detail?.penempatan || job.lokasi}
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Banner */}
              <div className="security-notice-card">
                <div className="security-icon-circle">
                  <Shield size={24} />
                </div>
                <div className="security-text-block">
                  <h4>Tips Keamanan Melamar Kerja</h4>
                  <p>
                    Solo Technopark dan perusahaan mitra tidak pernah memungut biaya apapun selama proses rekrutmen. Laporkan jika ada pihak yang meminta transfer uang atau tes yang mencurigakan.
                  </p>
                </div>
              </div>

              {/* Company Info Card */}
              {companyDetail && (
                <div className="company-profile-card">
                  <div className="company-card-header">
                    <div className="company-header-left">
                      <img src={companyDetail.logoUrl} alt={companyDetail.perusahaan} className="company-logo-large" />
                      <div>
                        <h3 className="company-card-name">
                          {companyDetail.perusahaan}
                        </h3>
                        <span className="company-industry-tag">{companyDetail.industri}</span>
                      </div>
                    </div>
                    {companyDetail.link && (
                      <a
                        href={companyDetail.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-visit-company"
                      >
                        Situs Web <ExternalLink size={14} />
                      </a>
                    )}
                  </div>

                  <div className="company-card-stats">
                    <div className="company-stat-box">
                      <div className="stat-value">
                        <Star size={16} className="star-icon" />
                        <span>{companyDetail.rating?.score || "4.8"}/5</span>
                      </div>
                      <small>{companyDetail.rating?.reviews || "120"} ulasan</small>
                    </div>
                    <div className="company-stat-box">
                      <div className="stat-value">
                        <Users size={16} />
                        <span>{companyDetail.karyawan}</span>
                      </div>
                      <small>Ukuran Tim</small>
                    </div>
                    <div className="company-stat-box">
                      <div className="stat-value">
                        <Award size={16} />
                        <span>Resmi</span>
                      </div>
                      <small>Mitra Solo Technopark</small>
                    </div>
                  </div>

                  <p className="company-card-desc">{companyDetail.deskripsi}</p>
                </div>
              )}
            </div>

            {/* Sidebar Column */}
            <div className="detail-sidebar-column">
              {/* Benefit Card */}
              {job.benefit_perusahaan?.length > 0 && (
                <div className="sidebar-widget-card">
                  <h4 className="widget-title">Benefit & Fasilitas</h4>
                  <div className="benefit-tags-wrapper">
                    {job.benefit_perusahaan.map((b, i) => (
                      <span key={i} className="benefit-tag-item">
                        ✓ {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Jobs */}
              {relatedJobs.length > 0 && (
                <div className="sidebar-widget-card">
                  <h4 className="widget-title">Lowongan Serupa</h4>
                  <div className="related-jobs-list">
                    {relatedJobs.map((related) => (
                      <div
                        key={related.id}
                        className="related-job-item"
                        onClick={() => navigate(`/pekerjaan/${related.id}`)}
                      >
                        <div className="related-item-top">
                          <div className="related-logo-box">
                            {related.logoUrl ? (
                              <img src={related.logoUrl} alt={related.perusahaan} />
                            ) : (
                              <span>{related.perusahaan?.[0] ?? "S"}</span>
                            )}
                          </div>
                          <div className="related-meta">
                            <h5 className="related-position">{related.posisi}</h5>
                            <span className="related-company">{related.perusahaan}</span>
                          </div>
                        </div>

                        <div className="related-info-row">
                          <span>{related.tipe_kerja}</span>
                          <span>•</span>
                          <span>{related.lokasi}</span>
                          <span>•</span>
                          <strong className="related-salary">{related.gaji}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Need Help Card */}
              <div className="sidebar-widget-card help-card">
                <h4>Butuh Bantuan?</h4>
                <p>Konsultasikan pertanyaan seputar lowongan dan rekrutmen melalui tim pusat karir Solo Technopark.</p>
                <Link to="/kontak" className="btn-sidebar-contact">
                  Hubungi Helpdesk STP
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal Lamar */}
      <LamarCard
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        job={job}
      />

      <Footer />
    </div>
  );
}

