import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import feather from "feather-icons";
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  Bookmark, 
  Clock, 
  CheckCircle,
  ArrowRight
} from "react-feather";
import jobsData from "../../data/JobList.json";
import LamarCard from "../../components/LamarCard";
import "./css/RekomendasiPekerjaan.css";

export default function RekomendasiPekerjaan() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    feather.replace();
    const saved = JSON.parse(localStorage.getItem("stp_bookmarks") || "[]");
    setBookmarkedIds(saved);
  }, []);

  const toggleBookmark = (e, jobId) => {
    e.stopPropagation();
    let updated;
    if (bookmarkedIds.includes(jobId)) {
      updated = bookmarkedIds.filter((id) => id !== jobId);
    } else {
      updated = [...bookmarkedIds, jobId];
    }
    setBookmarkedIds(updated);
    localStorage.setItem("stp_bookmarks", JSON.stringify(updated));
  };

  const handleApplyClick = (e, job) => {
    e.stopPropagation();
    const user = localStorage.getItem("stp_user");
    if (!user) {
      navigate("/login");
      return;
    }
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <section className="section-rekomendasi">
      <div className="rekomendasi-container">
        <div className="section-header-flex">
          <div>
            <span className="section-pill">Pilihan Terbaik</span>
            <h2 className="section-title">Rekomendasi Pekerjaan Terkini</h2>
            <p className="section-subtitle">
              Lowongan terverifikasi dengan prospek karir dan kompensasi terbaik.
            </p>
          </div>
          <Link to="/caripekerjaan" className="btn-lihat-semua">
            Lihat Semua Lowongan <ArrowRight size={18} />
          </Link>
        </div>

        <div className="job-cards-grid">
          {jobsData.slice(0, 6).map((job) => {
            const isBookmarked = bookmarkedIds.includes(job.id);
            return (
              <div 
                key={job.id} 
                className="stp-job-card"
                onClick={() => navigate(`/pekerjaan/${job.id}`)}
              >
                {/* Header */}
                <div className="card-top-row">
                  <div className="company-logo-badge">
                    {job.logoUrl ? (
                      <img src={job.logoUrl} alt={job.perusahaan} />
                    ) : (
                      <span className="logo-initial">{job.perusahaan?.[0] || "STP"}</span>
                    )}
                  </div>
                  <div className="title-company-block">
                    <h3 className="job-role-title">{job.posisi}</h3>
                    <div className="company-name-row">
                      <span>{job.perusahaan}</span>
                      {job.companyVerified && (
                        <CheckCircle size={15} className="verified-check" />
                      )}
                    </div>
                  </div>
                  <button 
                    className={`btn-bookmark-action ${isBookmarked ? "bookmarked" : ""}`}
                    onClick={(e) => toggleBookmark(e, job.id)}
                    aria-label="Simpan Lowongan"
                  >
                    <Bookmark size={17} />
                  </button>
                </div>

                {/* Badges Info */}
                <div className="job-tags-row">
                  <span className="job-tag">
                    <Briefcase size={13} /> {job.status_kepegawaian}
                  </span>
                  <span className="job-tag">
                    <MapPin size={13} /> {job.tipe_kerja} • {job.lokasi}
                  </span>
                  <span className="job-tag salary-tag">
                    <DollarSign size={13} /> {job.gaji}
                  </span>
                </div>

                {/* Footer */}
                <div className="card-bottom-row">
                  <div className="meta-time-block">
                    <small className="time-text">
                      <Clock size={12} /> {job.recruiterLastAccess}
                    </small>
                    <span className="deadline-text">
                      Batas: {job.deadline}
                    </span>
                  </div>

                  <button 
                    className="btn-quick-apply"
                    onClick={(e) => handleApplyClick(e, job)}
                  >
                    Lamar Cepat
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="center-cta-mobile">
          <Link to="/caripekerjaan" className="btn-lihat-semua full">
            Lihat Semua Lowongan <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Modal Lamar */}
      <LamarCard
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={selectedJob}
      />
    </section>
  );
}