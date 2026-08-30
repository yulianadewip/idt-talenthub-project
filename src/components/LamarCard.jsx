import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  X, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Upload, 
  FileText, 
  Briefcase, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink 
} from "react-feather";
import "./css/LamarCard.css";

export default function LamarCard({ isOpen, onClose, job }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nama: "",
    whatsapp: "",
    email: "",
    alamat: "",
    institusi: "",
    studi: "",
    pengalaman: "entry",
    coverNote: "",
    cvFileName: "",
    portofolioUrl: "",
    linkedinUrl: ""
  });

  const [errors, setErrors] = useState({});

  // Auto-fill from localStorage if user is logged in
  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setCurrentStep(1);
      const user = JSON.parse(localStorage.getItem("stp_user") || "null");
      if (user) {
        setFormData((prev) => ({
          ...prev,
          nama: user.name || prev.nama,
          email: user.email || prev.email,
          whatsapp: user.phone || prev.whatsapp,
          alamat: user.address || prev.alamat,
          institusi: user.education || prev.institusi,
          studi: user.major || prev.studi,
        }));
      }
    }
  }, [isOpen]);

  if (!isOpen || !job) return null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      setFormData((prev) => ({
        ...prev,
        cvFileName: files[0].name
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
    setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.nama.trim()) newErrors.nama = true;
      if (!formData.whatsapp.trim()) newErrors.whatsapp = true;
      if (!formData.email.trim()) newErrors.email = true;
      if (!formData.alamat.trim()) newErrors.alamat = true;
    } else if (step === 2) {
      if (!formData.institusi.trim()) newErrors.institusi = true;
      if (!formData.studi.trim()) newErrors.studi = true;
    } else if (step === 3) {
      if (!formData.cvFileName) newErrors.cv = true;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    // Save application to localStorage
    const savedApplications = JSON.parse(localStorage.getItem("stp_applications") || "[]");
    const newApplication = {
      id: "app_" + Date.now(),
      jobId: job.id,
      posisi: job.posisi,
      perusahaan: job.perusahaan,
      lokasi: job.lokasi,
      tipeKerja: job.tipe_kerja,
      status: "Terkirim",
      appliedAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }),
      applicant: {
        nama: formData.nama,
        email: formData.email,
        whatsapp: formData.whatsapp,
        cvFileName: formData.cvFileName || "CV_Lengkap.pdf",
        portofolioUrl: formData.portofolioUrl,
      }
    };

    localStorage.setItem("stp_applications", JSON.stringify([newApplication, ...savedApplications]));
    setIsSuccess(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Tutup">
          <X size={20} />
        </button>

        {isSuccess ? (
          <div className="modal-success-screen">
            <div className="success-icon-badge">
              <CheckCircle size={54} />
            </div>
            <h2>Lamaran Berhasil Terkirim!</h2>
            <p>
              Lamaran Anda untuk posisi <strong>{job.posisi}</strong> di <strong>{job.perusahaan}</strong> telah diteruskan ke tim rekruter.
            </p>
            <div className="application-summary-card">
              <div className="summary-row">
                <span>Pelamar:</span>
                <strong>{formData.nama}</strong>
              </div>
              <div className="summary-row">
                <span>Status Seleksi:</span>
                <span className="status-pill submitted">Sedang Ditinjau Rekruter</span>
              </div>
            </div>

            <div className="success-action-btns">
              <Link to="/profil" className="btn-go-profile" onClick={onClose}>
                Lihat Status di Profil <ArrowRight size={16} />
              </Link>
              <button className="btn-close-modal-alt" onClick={onClose}>
                Tutup Jendela
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Modal Header */}
            <div className="modal-job-header">
              <div className="modal-logo-box">
                {job.logoUrl ? (
                  <img src={job.logoUrl} alt={job.perusahaan} />
                ) : (
                  <span>{job.perusahaan?.[0] || "STP"}</span>
                )}
              </div>
              <div>
                <span className="modal-sub-label">Formulir Lamaran Cepat</span>
                <h2 className="modal-job-title">{job.posisi}</h2>
                <span className="modal-company-name">{job.perusahaan} • {job.lokasi}</span>
              </div>
            </div>

            {/* Stepper Progress */}
            <div className="modal-stepper">
              <div className={`step-item ${currentStep >= 1 ? "active" : ""} ${currentStep > 1 ? "done" : ""}`}>
                <div className="step-bullet">{currentStep > 1 ? "✓" : "1"}</div>
                <span>Data Diri</span>
              </div>
              <div className="step-divider"></div>
              <div className={`step-item ${currentStep >= 2 ? "active" : ""} ${currentStep > 2 ? "done" : ""}`}>
                <div className="step-bullet">{currentStep > 2 ? "✓" : "2"}</div>
                <span>Pengalaman</span>
              </div>
              <div className="step-divider"></div>
              <div className={`step-item ${currentStep >= 3 ? "active" : ""}`}>
                <div className="step-bullet">3</div>
                <span>Berkas CV</span>
              </div>
            </div>

            {/* Form Steps */}
            <form onSubmit={handleSubmit} className="modal-form-content">
              {currentStep === 1 && (
                <div className="form-step-panel">
                  <div className="form-group">
                    <label>Nama Lengkap <span className="req">*</span></label>
                    <input
                      type="text"
                      name="nama"
                      value={formData.nama}
                      onChange={handleChange}
                      placeholder="Masukkan nama lengkap Anda"
                      className={errors.nama ? "input-err" : ""}
                    />
                    {errors.nama && <span className="err-msg">Nama lengkap wajib diisi</span>}
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>WhatsApp / No HP <span className="req">*</span></label>
                      <input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="08123456789"
                        className={errors.whatsapp ? "input-err" : ""}
                      />
                      {errors.whatsapp && <span className="err-msg">No. WhatsApp wajib diisi</span>}
                    </div>

                    <div className="form-group">
                      <label>Alamat Email <span className="req">*</span></label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@domain.com"
                        className={errors.email ? "input-err" : ""}
                      />
                      {errors.email && <span className="err-msg">Email valid wajib diisi</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Domisili / Kota Saat Ini <span className="req">*</span></label>
                    <input
                      type="text"
                      name="alamat"
                      value={formData.alamat}
                      onChange={handleChange}
                      placeholder="Contoh: Surakarta, Jawa Tengah"
                      className={errors.alamat ? "input-err" : ""}
                    />
                    {errors.alamat && <span className="err-msg">Domisili wajib diisi</span>}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="form-step-panel">
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Institusi / Universitas <span className="req">*</span></label>
                      <input
                        type="text"
                        name="institusi"
                        value={formData.institusi}
                        onChange={handleChange}
                        placeholder="Universitas / Politeknik / SMK"
                        className={errors.institusi ? "input-err" : ""}
                      />
                      {errors.institusi && <span className="err-msg">Institusi wajib diisi</span>}
                    </div>

                    <div className="form-group">
                      <label>Jurusan / Program Studi <span className="req">*</span></label>
                      <input
                        type="text"
                        name="studi"
                        value={formData.studi}
                        onChange={handleChange}
                        placeholder="Teknik Informatika, Desain, dll."
                        className={errors.studi ? "input-err" : ""}
                      />
                      {errors.studi && <span className="err-msg">Program studi wajib diisi</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Tingkat Pengalaman Karir</label>
                    <select
                      name="pengalaman"
                      value={formData.pengalaman}
                      onChange={handleChange}
                    >
                      <option value="internship">Magang / Mahasiswa Tingkat Akhir</option>
                      <option value="entry">Fresh Graduate (0-1 Tahun)</option>
                      <option value="mid">Menengah (1-3 Tahun)</option>
                      <option value="senior">Senior (4+ Tahun)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Catatan / Surat Motivasi Singkat (Opsional)</label>
                    <textarea
                      name="coverNote"
                      rows="3"
                      value={formData.coverNote}
                      onChange={handleChange}
                      placeholder="Jelaskan secara singkat ketertarikan dan relevansi keahlian Anda untuk posisi ini..."
                    ></textarea>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="form-step-panel">
                  <div className="form-group">
                    <label>Unggah Dokumen CV (.PDF) <span className="req">*</span></label>
                    <div className={`file-upload-dropzone ${formData.cvFileName ? "has-file" : ""} ${errors.cv ? "input-err" : ""}`}>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleChange}
                        id="cv-file-input"
                      />
                      <label htmlFor="cv-file-input" className="file-upload-label">
                        <Upload size={28} className="upload-icon" />
                        {formData.cvFileName ? (
                          <div className="file-selected-info">
                            <strong>{formData.cvFileName}</strong>
                            <span>Klik untuk mengganti file</span>
                          </div>
                        ) : (
                          <div className="file-prompt-info">
                            <strong>Pilih file CV dari komputer</strong>
                            <span>Format PDF, maks. 5MB</span>
                          </div>
                        )}
                      </label>
                    </div>
                    {errors.cv && <span className="err-msg">Dokumen CV wajib diunggah</span>}
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Link Portofolio / GitHub</label>
                      <input
                        type="url"
                        name="portofolioUrl"
                        value={formData.portofolioUrl}
                        onChange={handleChange}
                        placeholder="https://behance.net/..."
                      />
                    </div>

                    <div className="form-group">
                      <label>Link LinkedIn</label>
                      <input
                        type="url"
                        name="linkedinUrl"
                        value={formData.linkedinUrl}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="modal-footer-nav">
                {currentStep > 1 && (
                  <button type="button" className="btn-step-prev" onClick={handleBack}>
                    <ArrowLeft size={16} /> Kembali
                  </button>
                )}

                {currentStep < 3 ? (
                  <button type="button" className="btn-step-next" onClick={handleNext}>
                    Lanjut <ArrowRight size={16} />
                  </button>
                ) : (
                  <button type="submit" className="btn-submit-apply">
                    Kirim Lamaran Sekarang
                  </button>
                )}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

