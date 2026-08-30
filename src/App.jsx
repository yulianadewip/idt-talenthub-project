import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Beranda from "./talenthub/beranda/Beranda";
import CariPekerjaan from "./talenthub/caripekerjaan/CariPekerjaan";
import DetailPekerjaan from "./components/DetailPekerjaan";
import Registrasi from "./talenthub/Registrasi";
import Login from "./talenthub/Login";
import Profil from "./talenthub/Profil/Profil";
import Tentang from "./talenthub/Tentang/Tentang";
import KontakKami from "./talenthub/Kontak/Kontak";
import jobDataRaw from "./data/JobList.json";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/caripekerjaan" element={<CariPekerjaan />} />
        <Route path="/pekerjaan/:id" element={<DetailPekerjaan jobs={jobDataRaw} />} />
        <Route path="/detail/:id" element={<DetailPekerjaan jobs={jobDataRaw} />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/kontak" element={<KontakKami />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registrasi" element={<Registrasi />} />
      </Routes>
    </Router>
  );
}