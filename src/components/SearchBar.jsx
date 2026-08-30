import React, { useState, useEffect } from "react";
import { Search, MapPin, X, Filter, RotateCcw } from "react-feather";
import "./css/SearchBar.css";

export default function SearchBar({ onSearch, initialFilters = {} }) {
  const [keyword, setKeyword] = useState(initialFilters.keyword || "");
  const [location, setLocation] = useState(initialFilters.location || "");
  const [filters, setFilters] = useState({
    level: initialFilters.level || "",
    status: initialFilters.status || "", // remote / onsite
    tipe: initialFilters.tipe || "",     // full time / part time
    industri: initialFilters.industri || "",
    gaji: initialFilters.gaji || "",
    sort: initialFilters.sort || "baru",
  });

  useEffect(() => {
    if (initialFilters.industri !== undefined) {
      setFilters((prev) => ({ ...prev, industri: initialFilters.industri || "" }));
    }
    if (initialFilters.keyword !== undefined) {
      setKeyword(initialFilters.keyword || "");
    }
  }, [initialFilters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onSearch({ keyword, location, ...newFilters });
  };

  const handleQuickChip = (chipType, chipValue) => {
    let updatedFilters = { ...filters };
    if (chipType === "status") {
      updatedFilters.status = filters.status === chipValue ? "" : chipValue;
    } else if (chipType === "industri") {
      updatedFilters.industri = filters.industri === chipValue ? "" : chipValue;
    } else if (chipType === "level") {
      updatedFilters.level = filters.level === chipValue ? "" : chipValue;
    }
    setFilters(updatedFilters);
    onSearch({ keyword, location, ...updatedFilters });
  };

  const handleClear = () => {
    setKeyword("");
    setLocation("");
    const resetFilters = {
      level: "",
      status: "",
      tipe: "",
      industri: "",
      gaji: "",
      sort: "baru",
    };
    setFilters(resetFilters);
    onSearch({ keyword: "", location: "", ...resetFilters });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch({ keyword, location, ...filters });
  };

  return (
    <div className="searchbar-master-card">
      {/* Top Search Inputs Form */}
      <form className="search-top-row" onSubmit={handleSearchSubmit}>
        <div className="input-search-field">
          <Search size={18} className="field-icon" />
          <input
            type="text"
            placeholder="Posisi, keahlian, atau perusahaan..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          {keyword && (
            <button 
              type="button" 
              className="clear-input-btn" 
              onClick={() => setKeyword("")}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="input-search-field location-field">
          <MapPin size={18} className="field-icon" />
          <input
            type="text"
            placeholder="Lokasi (Surakarta, Jogja, Remote...)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          {location && (
            <button 
              type="button" 
              className="clear-input-btn" 
              onClick={() => setLocation("")}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="search-buttons-group">
          <button type="button" className="btn-filter-reset" onClick={handleClear}>
            <RotateCcw size={15} /> Reset
          </button>
          <button type="submit" className="btn-search-execute">
            <Search size={16} /> Cari
          </button>
        </div>
      </form>

      {/* Dropdown Filters Row */}
      <div className="search-dropdowns-row">
        <div className="filter-select-wrap">
          <select name="level" value={filters.level} onChange={handleFilterChange}>
            <option value="">Semua Level</option>
            <option value="internship">Internship / Magang</option>
            <option value="entry">Entry Level / Freshgrad</option>
            <option value="mid">Mid Level (1-3 th)</option>
            <option value="senior">Senior Level (4+ th)</option>
          </select>
        </div>

        <div className="filter-select-wrap">
          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">Tipe Lokasi</option>
            <option value="remote">Remote (Kerja Jarak Jauh)</option>
            <option value="onsite">Onsite (Di Kantor)</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>

        <div className="filter-select-wrap">
          <select name="tipe" value={filters.tipe} onChange={handleFilterChange}>
            <option value="">Status Kerja</option>
            <option value="full time">Full Time (Penuh Waktu)</option>
            <option value="part time">Part Time / Kontrak</option>
          </select>
        </div>

        <div className="filter-select-wrap">
          <select name="industri" value={filters.industri} onChange={handleFilterChange}>
            <option value="">Semua Industri</option>
            <option value="teknologi">Teknologi & IT</option>
            <option value="industri kreatif">Industri Kreatif & Desain</option>
            <option value="keuangan">Keuangan & Perbankan</option>
            <option value="administrasi">Administrasi & HR</option>
          </select>
        </div>

        <div className="filter-select-wrap">
          <select name="gaji" value={filters.gaji} onChange={handleFilterChange}>
            <option value="">Rentang Gaji</option>
            <option value="0-3">&lt; Rp 3 Juta</option>
            <option value="3-6">Rp 3 - 6 Juta</option>
            <option value="6-10">Rp 6 - 10 Juta</option>
            <option value="10+">&gt; Rp 10 Juta</option>
          </select>
        </div>

        <div className="filter-select-wrap sort-wrap">
          <select name="sort" value={filters.sort} onChange={handleFilterChange}>
            <option value="baru">Urutkan: Terbaru</option>
            <option value="lama">Urutkan: Terlama</option>
          </select>
        </div>
      </div>

      {/* Quick Filter Chips */}
      <div className="quick-chips-row">
        <span className="chips-label"><Filter size={13} /> Filter Cepat:</span>
        <button 
          type="button"
          className={`chip-btn ${filters.status === "remote" ? "active" : ""}`}
          onClick={() => handleQuickChip("status", "remote")}
        >
          Remote
        </button>
        <button 
          type="button"
          className={`chip-btn ${filters.industri === "teknologi" ? "active" : ""}`}
          onClick={() => handleQuickChip("industri", "teknologi")}
        >
          Teknologi
        </button>
        <button 
          type="button"
          className={`chip-btn ${filters.industri === "industri kreatif" ? "active" : ""}`}
          onClick={() => handleQuickChip("industri", "industri kreatif")}
        >
          Desain Kreatif
        </button>
        <button 
          type="button"
          className={`chip-btn ${filters.level === "entry" ? "active" : ""}`}
          onClick={() => handleQuickChip("level", "entry")}
        >
          Fresh Graduate
        </button>
        <button 
          type="button"
          className={`chip-btn ${filters.level === "internship" ? "active" : ""}`}
          onClick={() => handleQuickChip("level", "internship")}
        >
          Magang / Internship
        </button>
      </div>
    </div>
  );
}

