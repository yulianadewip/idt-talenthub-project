import React from "react";
import { MapPin, Navigation, Phone, Mail } from "react-feather";
import "./css/Map.css";

export default function Map() {
  return (
    <section className="section-map-wrapper">
      <div className="map-inner-container">
        <div className="map-info-floating-card">
          <div className="map-info-header">
            <div className="map-icon-box">
              <MapPin size={22} />
            </div>
            <div>
              <span className="map-location-tag">Lokasi Kampus</span>
              <h3 className="map-location-title">Kawasan Solo Technopark</h3>
            </div>
          </div>

          <p className="map-location-desc">
            Jl. Ki Hajar Dewantara No.19, Jebres, Kec. Jebres, Kota Surakarta, Jawa Tengah 57126
          </p>

          <div className="map-contact-items">
            <div className="map-contact-line">
              <Phone size={15} /> (+62) 271 666662
            </div>
            <div className="map-contact-line">
              <Mail size={15} /> info.solotechnopark@gmail.com
            </div>
          </div>

          <a 
            href="https://maps.google.com/?q=Solo+Techno+Park" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-get-directions"
          >
            <Navigation size={16} /> Petunjuk Arah
          </a>
        </div>

        <div className="iframe-map-box">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.8334!2d110.8493506!3d-7.5554372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a168e21d64033%3A0x2a38d47d18c6e0c7!2sSolo%20Techno%20Park!5e0!3m2!1sen!2sid!4v1695560000000!5m2!1sen!2sid"
            width="100%"
            height="460"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps - Solo Technopark"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

