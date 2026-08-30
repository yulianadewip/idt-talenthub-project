import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./css/Gallery.css";

export default function GaleriSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="galeri-section">
      <div className="galeri-grid">
        {/* Kolom 1 */}
        <div className="col" data-aos="fade-down" data-aos-delay="0">
          <img src="/img1.jpg" alt="img1" className="img-medium" />
          <img src="/img2.jpg" alt="img2" className="img-medium" />
        </div>

        {/* Kolom 2 */}
        <div className="col" data-aos="fade-down" data-aos-delay="100">
          <img src="/img3.jpg" alt="img3" className="img-small" />
          <img src="/img4.jpg" alt="img4" className="img-small" />
          <img src="/img5.jpg" alt="img5" className="img-small" />
        </div>

        {/* Kolom 3 */}
        <div className="col" data-aos="fade-down" data-aos-delay="200">
          <img src="/img6.jpg" alt="img6" className="img-large" />
        </div>

        {/* Kolom 4 */}
        <div className="col" data-aos="fade-down" data-aos-delay="300">
          <img src="/img7.jpg" alt="img7" className="img-medium" />
        </div>

        {/* Kolom 5 */}
        <div className="col" data-aos="fade-down" data-aos-delay="300">
          <img src="/img8.jpg" alt="img8" className="img-medium" />
        </div>

        {/* Kolom 6 */}
        <div className="col" data-aos="fade-down" data-aos-delay="200">
          <img src="/img9.jpg" alt="img9" className="img-large" />
        </div>

        {/* Kolom 7 */}
        <div className="col" data-aos="fade-down" data-aos-delay="100">
          <img src="/img10.jpg" alt="img10" className="img-small" />
          <img src="/img11.jpg" alt="img11" className="img-small" />
          <img src="/img12.jpg" alt="img12" className="img-small" />
        </div>

        {/* Kolom 8 */}
        <div className="col" data-aos="fade-down" data-aos-delay="0">
          <img src="/img13.jpg" alt="img13" className="img-medium" />
          <img src="/img14.jpg" alt="img14" className="img-medium" />
        </div>

        {/* Teks di tengah */}
        <div className="galeri-text-inline" data-aos="fade-down" data-aos-delay="400">
          <span className="tag">Kisah Sukses</span>
          <h2>
            Jelajahi Peluang Karir di <br />
            Talent Hub
          </h2>
        </div>
      </div>
    </section>
  );
}
