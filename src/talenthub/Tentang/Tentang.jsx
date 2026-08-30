import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
    Award,
    Target,
    Users,
    Compass,
    CheckCircle,
    Cpu,
    Layers,
    ArrowRight,
    TrendingUp,
    Shield,
    Briefcase
} from "react-feather";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BreadCrumb from "../../components/BreadCrumb";
import "./Tentang.css";

export default function Tentang() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const stats = [
        { number: "250+", label: "Mitra Industri & BUMN", icon: <Briefcase size={24} /> },
        { number: "10.000+", label: "Alumni Terlatih & Tersertifikasi", icon: <Award size={24} /> },
        { number: "5.000+", label: "Penempatan Kerja Berhasil", icon: <TrendingUp size={24} /> },
        { number: "96%", label: "Tingkat Kepuasan Rekruter", icon: <Shield size={24} /> }
    ];

    const values = [
        {
            title: "Inovasi Berkelanjutan",
            desc: "Mengadaptasi kurikulum dan teknologi terkini agar talenta selalu relevan dengan dinamika revolusi industri 4.0.",
            icon: <Cpu size={26} />
        },
        {
            title: "Integritas & Kualitas",
            desc: "Menjamin proses verifikasi lowongan kerja dan standarisasi kompetensi talenta yang transparan dan terpercaya.",
            icon: <Shield size={26} />
        },
        {
            title: "Akselerasi Karir",
            desc: "Menyediakan jalur karir langsung melalui job-matching cerdas, mentoring industri, dan magang tersertifikasi.",
            icon: <TrendingUp size={26} />
        },
        {
            title: "Kolaborasi Pentahelix",
            desc: "Menyatukan pemerintah, akademisi, pelaku usaha, komunitas, dan media untuk membangun ekosistem digital nasional.",
            icon: <Users size={26} />
        }
    ];

    const clusters = [
        {
            name: "Sektor Manufaktur & Otomasi",
            desc: "Pusat pelatihan CNC, Mold Making, Otomasi Industri, dan CAD/CAM dengan standar sertifikasi internasional."
        },
        {
            name: "Digital & Information Technology Hub",
            desc: "Inkubasi startup, web & mobile engineering, cybersecurity, data science, dan cloud computing bersama mitra global."
        },
        {
            name: "Industri Kreatif, Animasi & Game",
            desc: "Studio animasi 3D, game development center, audio engineering, dan visual content creation."
        },
        {
            name: "Pusat Riset Energi & Bio-Teknologi",
            desc: "Fasilitas riset terapan energi baru terbarukan, teknologi pengolahan pangan, dan bio-material."
        }
    ];

    return (
        <div className="tentang-page-layout">
            <Navbar />

            <main className="tentang-main-content">
                {/* Hero Section */}
                <section className="tentang-hero-section">
                    <div className="tentang-hero-container">
                        <BreadCrumb items={[{ label: "Tentang Kami" }]} />
                        <span className="section-pill">Pusat Sains & Teknologi Terpadu</span>
                        <h1 className="tentang-hero-title">
                            Membangun Masa Depan <br />
                            <span className="gold-highlight">Talenta Vokasi & Digital Indonesia</span>
                        </h1>
                        <p className="tentang-hero-desc">
                            TalentHub Solo Technopark adalah platform penghubung strategis antara lulusan vokasi terampil, talenta teknologi, dan perusahaan terkemuka nasional maupun global.
                        </p>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="tentang-stats-section">
                    <div className="container-custom">
                        <div className="stats-grid-row">
                            {stats.map((s, idx) => (
                                <div key={idx} className="stat-highlight-card">
                                    <div className="stat-icon-wrap">{s.icon}</div>
                                    <span className="stat-number">{s.number}</span>
                                    <p className="stat-label">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Story Section */}
                <section className="tentang-story-section">
                    <div className="container-custom">
                        <div className="story-grid-2">
                            <div className="story-image-column">
                                <div className="story-image-frame">
                                    <img src="/header1.png" alt="Solo Technopark" className="story-main-img" />
                                    <div className="story-floating-badge">
                                        <Award size={20} className="badge-icon" />
                                        <div>
                                            <strong>Pusat Riset & Vokasi</strong>
                                            <small>Kawasan Sains Surakarta</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="story-text-column">
                                <span className="section-pill">Kilas Balik & Visi</span>
                                <h2 className="section-title">Solo Technopark: Episentrum Inovasi & SDM Unggul</h2>
                                <p className="story-paragraph">
                                    Didirikan oleh Pemerintah Kota Surakarta, <strong>Solo Technopark (STP)</strong> beroperasi sebagai kawasan terpadu yang memadukan unsur ilmu pengetahuan, teknologi, industri, dan bisnis.
                                </p>
                                <p className="story-paragraph">
                                    Melalui <strong>TalentHub</strong>, kami menjawab tantangan kesenjangan keterampilan (*skills gap*) antara dunia pendidikan dan kebutuhan nyata industri dengan memfasilitasi kurasi karir berbasis kompetensi nyata.
                                </p>

                                <div className="vision-mission-cards">
                                    <div className="vm-card">
                                        <div className="vm-icon"><Target size={20} /></div>
                                        <div>
                                            <h4>Visi</h4>
                                            <p>Menjadi pusat sains dan teknologi terdepan dalam membentuk talenta yang kompeten, berdaya saing global, dan mandiri.</p>
                                        </div>
                                    </div>

                                    <div className="vm-card">
                                        <div className="vm-icon"><Compass size={20} /></div>
                                        <div>
                                            <h4>Misi</h4>
                                            <p>Menyelenggarakan pelatihan vokasi terstandar, memfasilitasi penyerapan tenaga kerja, dan menginkubasi startup teknologi.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Core Values Section */}
                <section className="tentang-values-section">
                    <div className="container-custom">
                        <div className="section-header-centered">
                            <span className="section-pill">Nilai & Prinsip</span>
                            <h2 className="section-title">Pilar Keunggulan TalentHub</h2>
                            <p className="section-subtitle">
                                Fondasi pelayanan kami untuk menciptakan ekosistem ketenagakerjaan yang adil, cepat, dan terpercaya.
                            </p>
                        </div>

                        <div className="values-grid">
                            {values.map((v, i) => (
                                <div key={i} className="value-card">
                                    <div className="value-icon-box">{v.icon}</div>
                                    <h3 className="value-title">{v.title}</h3>
                                    <p className="value-desc">{v.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Clusters Section */}
                <section className="tentang-clusters-section">
                    <div className="container-custom">
                        <div className="section-header-centered">
                            <span className="section-pill">Fasilitas & Klaster</span>
                            <h2 className="section-title">Kawasan Pengembangan Kejuruan Terpadu</h2>
                            <p className="section-subtitle">
                                Solo Technopark dilengkapi dengan fasilitas berstandar industri modern untuk mendukung berbagai sektor unggulan.
                            </p>
                        </div>

                        <div className="clusters-grid">
                            {clusters.map((c, i) => (
                                <div key={i} className="cluster-card">
                                    <div className="cluster-number">0{i + 1}</div>
                                    <h3 className="cluster-title">{c.name}</h3>
                                    <p className="cluster-desc">{c.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Banner */}
                <section className="tentang-cta-section">
                    <div className="container-custom">
                        <div className="tentang-cta-box">
                            <h2 className="cta-headline">Siap Menemukan Peluang Karir Terbaik?</h2>
                            <p className="cta-subtitle">
                                Daftar sekarang sebagai talenta terverifikasi Solo Technopark atau bermitra dengan kami untuk merekrut SDM unggulan.
                            </p>
                            <div className="cta-buttons-row">
                                <Link to="/caripekerjaan" className="btn-cta-gold">
                                    Jelajahi Lowongan Kerja <ArrowRight size={18} />
                                </Link>
                                <Link to="/kontak" className="btn-cta-outline">
                                    Hubungi Tim Kemitraan
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}