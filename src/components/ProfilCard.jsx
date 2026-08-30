import React, { useState, useEffect } from 'react';
import "./css/ProfilCard.css";

const ProfileBanner = ({ userData }) => {
  const [role, setRole] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    if (userData) {
      setRole(userData.role || '');
      setLinkedin(userData.linkedin || '');
    }
  }, [userData]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  return (
    <div className="profile-banner">
      <div className="banner-content">
        <div className="text-section">
          <h1>Hai {userData?.name || 'User'}</h1>
          <input
            type="text"
            placeholder="Frontend Engineer | UI/UX Designer"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <input
            type="text"
            placeholder="LinkedIn username"
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
          />
        </div>
        <div className="photo-section">
          {photo ? (
            <img src={photo} alt="Profile" className="profile-photo" />
          ) : (
            <label className="upload-label">
              Upload Photo
              <input type="file" accept="image/*" onChange={handlePhotoUpload} />
            </label>
          )}
        </div>
      </div>
      <div className="gear-overlay" />
    </div>
  );
};

export default ProfileBanner;
