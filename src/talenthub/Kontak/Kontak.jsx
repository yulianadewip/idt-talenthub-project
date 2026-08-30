import React, { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  MessageSquare,
  Clock,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Check
} from "react-feather";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Map from "../../components/Map";
import BreadCrumb from "../../components/BreadCrumb";
import "./Kontak.css";

export default function KontakKami() {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    kategori: "pertanyaan_loker",
    pesan: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqs = [
    {
      q: "Apakah pendaftaran akun dan melamar pekerjaan di TalentHub dipungut biaya?",
      a: "Tidak sama sekali. Seluruh proses pendaftaran, pembuatan profil talenta, dan pengiriman lamaran di TalentHub Solo Technopark 100% gratis dan bebas biaya administrasi."
    },
    {
      q: "Bagaimana cara perusahaan mendaftar sebagai mitra rekruter di TalentHub?",
      a: "Perusahaan dapat menghubungi tim kemitraan kami melalui formulir kontak ini atau mengirimkan proposal kerjasama ke info.solotechnopark@gmail.com untuk proses verifikasi profil instansi."
    },
    {
      q: "Berapa lama waktu respon setelah mengirimkan lamaran kerja?",
      a: "Waktu peninjauan bergantung pada masing-masing rekruter perusahaan, rata-rata antara 3 hingga 14 hari kerja. Anda dapat memantau status lamaran secara real-time di halaman profil."
    },
    {
      q: "Apakah alumni non-Solo Technopark boleh melamar lowongan di platform ini?",
      a: "Tentu saja! Lowongan kerja di TalentHub terbuka luas untuk seluruh pencari kerja, lulusan SMK/Politeknik, sarjana, maupun profesional dari seluruh Indonesia."
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setToastMessage("Pesan Anda berhasil dikirim! Tim helpdesk kami akan segera menghubungi Anda.");
      setFormData({
        nama: "",
        email: "",
        whatsapp: "",
        kategori: "pertanyaan_loker",
        pesan: ""
      });

      setTimeout(() => setToastMessage(""), 5000);
    }, 1000);
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  return (
    <div className="kontak-page-layout">
      <Navbar />

      <main className="kontak-main-content">
        {/* Header Hero */}
        <section className="kontak-hero-section">
          <div className="kontak-hero-container">
            <BreadCrumb items={[{ label: "Kontak Kami" }]} />
            <span className="section-pill">Layanan Bantuan & Kemitraan</span>
            <h1 className="kontak-hero-title">Hubungi Tim Solo Technopark</h1>
            <p className="kontak-hero-desc">
              Punya pertanyaan seputar rekrutmen, kemitraan industri, atau pelatihan kejuruan? Kami siap melayani dan memberikan solusi terbaik bagi Anda.
            </p>
          </div>
        </section>

        {/* 3 Contact Cards */}
        <section className="contact-cards-section">
          <div className="kontak-container">
            <div className="contact-cards-grid">
              <div className="contact-info-card">
                <div className="card-icon-circle">
                  <MapPin size={24} />
                </div>
                <h3>Alamat Kampus</h3>
                <p>
                  Kawasan Sains dan Teknologi - Solo Technopark,<br />
                  Jl. Ki Hajar Dewantara No.19, Jebres, Kota Surakarta 57126
                </p>
              </div>

              <div className="contact-info-card highlighted">
                <div className="card-icon-circle">
                  <Phone size={24} />
                </div>
                <h3>Telepon & WhatsApp</h3>
                <p>
                  Senin - Jumat (08:00 - 16:00 WIB)<br />
                  <strong>(+62) 271 666662</strong> / <strong>0812-3456-7890</strong>
                </p>
              </div>

              <div className="contact-info-card">
                <div className="card-icon-circle">
                  <Mail size={24} />
                </div>
                <h3>Email Resmi</h3>
                <p>
                  Layanan Bantuan & Kemitraan:<br />
                  <strong>info.solotechnopark@gmail.com</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Form & FAQ Section */}
        <section className="form-faq-section">
          <div className="kontak-container">
            {toastMessage && (
              <div className="kontak-toast-success">
                <Check size={18} /> {toastMessage}
              </div>
            )}

            <div className="form-faq-grid">
              {/* Form Column */}
              <div className="kontak-form-card">
                <div className="form-heading-block">
                  <span className="section-pill">Kirim Pesan</span>
                  <h2 className="form-card-title">Tinggalkan Pesan untuk Tim Kami</h2>
                  <p className="form-card-desc">
                    Isi formulir berikut dan staf kami akan merespons dalam waktu 1x24 jam kerja.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="kontak-interactive-form">
                  <div className="form-row-2">
                    <div className="form-field">
                      <label>Nama Lengkap <span className="req">*</span></label>
                      <input
                        type="text"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        placeholder="Nama Anda"
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label>Email Aktif <span className="req">*</span></label>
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

                  <div className="form-row-2">
                    <div className="form-field">
                      <label>No. WhatsApp <span className="req">*</span></label>
                      <input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="08123456789"
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label>Kategori Keperluan</label>
                      <select
                        name="kategori"
                        value={formData.kategori}
                        onChange={handleChange}
                      >
                        <option value="pertanyaan_loker">Pertanyaan Lowongan Kerja</option>
                        <option value="kemitraan">Kemitraan Perusahaan & Rekruter</option>
                        <option value="pelatihan">Informasi Pelatihan & Vokasi</option>
                        <option value="kendala_teknis">Kendala Akun & Teknis</option>
                        <option value="lainnya">Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label>Pesan / Pertanyaan <span className="req">*</span></label>
                    <textarea
                      name="pesan"
                      rows="4"
                      value={formData.pesan}
                      onChange={handleChange}
                      placeholder="Tuliskan pertanyaan atau kebutuhan Anda secara detail..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-send-message" disabled={isSubmitting}>
                    {isSubmitting ? (
                      "Mengirim Pesan..."
                    ) : (
                      <>
                        <Send size={16} /> Kirim Pesan Sekarang
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* FAQ Column */}
              <div className="kontak-faq-column">
                <div className="form-heading-block">
                  <span className="section-pill">Pusat Bantuan</span>
                  <h2 className="form-card-title">Pertanyaan Sering Diajukan</h2>
                  <p className="form-card-desc">
                    Temukan jawaban cepat atas pertanyaan umum seputar platform TalentHub Solo Technopark.
                  </p>
                </div>

                <div className="faq-accordion-list">
                  {faqs.map((faq, index) => (
                    <div 
                      key={index} 
                      className={`faq-item-card ${openFaqIndex === index ? "expanded" : ""}`}
                    >
                      <button
                        className="faq-question-btn"
                        onClick={() => toggleFaq(index)}
                        type="button"
                      >
                        <span className="faq-q-text">{faq.q}</span>
                        {openFaqIndex === index ? (
                          <ChevronUp size={18} className="faq-arrow" />
                        ) : (
                          <ChevronDown size={18} className="faq-arrow" />
                        )}
                      </button>
                      {openFaqIndex === index && (
                        <div className="faq-answer-body">
                          <p>{faq.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <Map />
      </main>

      <Footer />
    </div>
  );
}
