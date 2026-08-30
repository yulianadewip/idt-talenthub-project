import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Header from "./Header";
import SearchBar from "../../components/SearchBar";
import PekerjaanCard from "./PekerjaanCard";
import BreadCrumb from "../../components/BreadCrumb";
import Footer from "../../components/Footer";
import Karir from "../beranda/Karir";
import jobDataRaw from "../../data/JobList.json";

export default function CariPekerjaan() {
  const [jobData, setJobData] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [activeFilters, setActiveFilters] = useState({});
  const location = useLocation();

  // Parse URL search parameters on mount or location.search change
  const getURLFilters = () => {
    const params = new URLSearchParams(location.search);
    return {
      keyword: params.get("keyword") || "",
      location: params.get("lokasi") || "",
      industri: params.get("industri") || "",
      level: params.get("level") || "",
      status: params.get("status") || "",
      tipe: params.get("tipe") || "",
      gaji: params.get("gaji") || "",
      sort: params.get("sort") || "baru",
    };
  };

  // Normalisasi data saat load pertama kali
  useEffect(() => {
    const normalize = (str) => str?.trim().toLowerCase() || "";

    const jobs = jobDataRaw.map((j) => {
      let gajiMin = 0;
      const digits = j.gaji?.match(/\d+/g);
      if (digits && digits.length > 0) {
        gajiMin = parseInt(digits[0], 10);
      }

      return {
        ...j,
        levelNorm: normalize(j.level),
        statusKepegawaianNorm: normalize(j.status_kepegawaian),
        tipeKerjaNorm: normalize(j.tipe_kerja),
        industriNorm: normalize(j.industri),
        lokasiNorm: normalize(j.lokasi),
        posisiNorm: normalize(j.posisi),
        perusahaanNorm: normalize(j.perusahaan),
        gajiMin: gajiMin,
      };
    });

    setJobData(jobs);

    // Initial search filter with URL parameters
    const urlFilters = getURLFilters();
    setActiveFilters(urlFilters);
    applyFilter(jobs, urlFilters);
  }, [location.search]);

  const applyFilter = (jobsList, filters) => {
    const normalize = (str) => str?.trim().toLowerCase() || "";
    let result = [...jobsList];

    // Keyword
    if (filters.keyword) {
      const kw = normalize(filters.keyword);
      result = result.filter(
        (j) => j.posisiNorm.includes(kw) || j.perusahaanNorm.includes(kw)
      );
    }

    // Lokasi
    if (filters.location) {
      const loc = normalize(filters.location);
      result = result.filter((j) => j.lokasiNorm.includes(loc));
    }

    // Level
    if (filters.level) {
      const lvl = normalize(filters.level);
      result = result.filter((j) => j.levelNorm.includes(lvl));
    }

    // Tipe kerja (remote / onsite / hybrid)
    if (filters.status) {
      const status = normalize(filters.status);
      result = result.filter((j) => j.tipeKerjaNorm.includes(status));
    }

    // Status kepegawaian (full time / part time)
    if (filters.tipe) {
      const tipe = normalize(filters.tipe);
      result = result.filter((j) => j.statusKepegawaianNorm.includes(tipe));
    }

    // Industri
    if (filters.industri) {
      const ind = normalize(filters.industri);
      result = result.filter((j) => j.industriNorm.includes(ind));
    }

    // Gaji (range)
    if (filters.gaji) {
      switch (filters.gaji) {
        case "0-3":
          result = result.filter((j) => j.gajiMin <= 3);
          break;
        case "3-6":
          result = result.filter((j) => j.gajiMin >= 3 && j.gajiMin <= 6);
          break;
        case "6-10":
          result = result.filter((j) => j.gajiMin >= 6 && j.gajiMin <= 10);
          break;
        case "10+":
          result = result.filter((j) => j.gajiMin >= 10);
          break;
      }
    }

    // Sorting
    if (filters.sort === "lama") {
      result.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    } else {
      result.sort((a, b) => new Date(b.deadline) - new Date(a.deadline));
    }

    setFilteredJobs(result);
  };

  const handleSearch = (newFilters) => {
    setActiveFilters(newFilters);
    applyFilter(jobData, newFilters);
  };

  const handleResetFilters = () => {
    const emptyFilters = {
      keyword: "",
      location: "",
      level: "",
      status: "",
      tipe: "",
      industri: "",
      gaji: "",
      sort: "baru",
    };
    setActiveFilters(emptyFilters);
    applyFilter(jobData, emptyFilters);
  };

  return (
    <div className="cari-pekerjaan-page">
      <Navbar />
      <Header totalJobs={filteredJobs.length} />

      <main className="container" style={{ paddingTop: "24px", paddingBottom: "60px" }}>
        <BreadCrumb 
          items={[
            { label: "Cari Lowongan Kerja", path: "/caripekerjaan" },
            ...(activeFilters.industri ? [{ label: `Industri: ${activeFilters.industri}` }] : []),
            ...(activeFilters.keyword ? [{ label: `Kata Kunci: "${activeFilters.keyword}"` }] : [])
          ]}
        />

        <SearchBar onSearch={handleSearch} initialFilters={activeFilters} />

        <PekerjaanCard jobs={filteredJobs} onResetFilters={handleResetFilters} />
      </main>

      <Karir />
      <Footer />
    </div>
  );
}

