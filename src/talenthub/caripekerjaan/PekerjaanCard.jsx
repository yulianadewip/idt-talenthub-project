import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Bookmark,
  CheckCircle,
  Clock,
  Inbox,
  ArrowRight
} from "react-feather";
import LamarCard from "../../components/LamarCard";
import "./css/PekerjaanCard.css";

export default function PekerjaanCard({ jobs = [], onResetFilters }) {
  const [selectedJob, setSelectedJob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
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

  const handleApply = (e, job) => {
    e.stopPropagation();
    const user = localStorage.getItem("stp_user");
    if (!user) {
      navigate("/login");
      return;
    }
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  if (!jobs || jobs.length === 0) {
    return (
      <div className="empty-jobs-card">
        <div className="empty-icon-box">
          <Inbox size={40} />
        </div>
        <h3>Tidak Ada Lowongan yang Sesuai</h3>
        <p>
          Coba sesuaikan kata kunci pencarian atau ubah filter untuk menemukan peluang karir lainnya.
        </p>
        {onResetFilters && (
          <button className="btn-reset-empty" onClick={onResetFilters}>
            Reset Semua Filter
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="pekerjaan-cards-section">
      <div className="jobs-result-bar">
        <span>Menemukan <strong>{jobs.length}</strong> lowongan pekerjaan</span>
      </div>

      <div className="pekerjaan-cards-grid">
        {jobs.map((job) => {
          const isBookmarked = bookmarkedIds.includes(job.id);
          return (
            <div 
              key={job.id} 
              className="stp-pekerjaan-card"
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
                {job.level && (
                  <span className="job-tag level-tag">
                    {job.level}
                  </span>
                )}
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

                <div className="card-actions-group">
                  <button 
                    className="btn-quick-apply"
                    onClick={(e) => handleApply(e, job)}
                  >
                    Lamar Cepat
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Lamar */}
      <LamarCard
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={selectedJob}
      />
    </div>
  );
}

