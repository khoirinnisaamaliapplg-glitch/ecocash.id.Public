import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//import EcoCashLanding from "./Beranda/welcome";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import RequestRvm from "./pages/RequestRvm";
import NewsDetail from "./pages/NewsDetail";
import Footer from "./components/layout/Footer";
import BotAssistant from "./components/bot/BotAssistant";
import DaftarKemitraan from "./pages/DaftarKemitraan";
import IndustriRecyler from "./pages/IndustriRecyler";
import BankSampah from "./pages/BankSampah";
import MitraPenjemput from "./pages/MitraPenjemput";
import ProgramDonasi from "./pages/ProgramDonasi";
import EcoCashAkademi from "./pages/EcoCashAcademy";
import KalkulatorKarbon from "./pages/KalkulatorKarbon";
import PanduanMaterial from "./pages/PanduanMaterial";
import GovernmentSolution from "./pages/GovernmentSolution";
import UniversitySchoolSolution from "./pages/UniversitySchoolSolution";
import RetailMallSolution from "./pages/RetailMallSolution";
import CorporationSolution from "./pages/CorporationSolution";
import CaraKerjaPengguna from "./pages/CaraKerjaPengguna";
import CaraKerjaTeknologiRVM from "./pages/CaraKerjaTeknologiRVM";
import CaraKerjaKelolaLokasi from "./pages/CaraKerjaKelolaLokasi";
import CaraKerjaMitraLapangan from "./pages/CaraKerjaMitraLapangan";
import AllNewsPage from "./pages/AllNewsPage";
import CustomerStoriesPage from "./pages/CustomerStoriesPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-body selection:bg-teal-500 selection:text-white">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<Home />} />

            {/* Solusi Menu List */}
            {/* Request RVM Page */}
            <Route path="/request-rvm" element={<RequestRvm />} />

            {/* Partner Pages List */}
            {/* Daftar Kemitraan Page */}
            <Route path="/daftar-kemitraan" element={<DaftarKemitraan />} />
            {/* Industries Detail Page */}
            <Route path="/industries" element={<IndustriRecyler />} />
            {/* Bank Sampah Detail Page */}
            <Route path="/bank-sampah" element={<BankSampah />} />
            {/* Collector Detail Page */}
            <Route path="/mitra-penjemput" element={<MitraPenjemput />} />

            {/* Akademi Menu List */}
            {/* Program Donasi Page */}
            <Route path="/donation-programs" element={<ProgramDonasi />} />
            {/* EcoCash Akademi Page */}
            <Route path="/academy" element={<EcoCashAkademi />} />
            {/* Kalkulator Karbon Page */}
            <Route path="/carbon-calculator" element={<KalkulatorKarbon />} />
            {/* Panduan Material Page */}
            <Route path="/material-guides" element={<PanduanMaterial />} />

            {/* Solution menu list */}
            {/* Government Solution Page */}
            <Route path="/solusi-pemerintah" element={<GovernmentSolution />} />
            {/* University/School Solution Page */}
            <Route
              path="/solusi-kampus"
              element={<UniversitySchoolSolution />}
            />
            {/* Retail/Mall Solution Page */}
            <Route path="/solusi-retail" element={<RetailMallSolution />} />
            {/* Corporation Solution Page */}
            <Route
              path="/solusi-perusahaan"
              element={<CorporationSolution />}
            />

            {/* Cara Kerja menu list */}
            {/* Untuk Pengguna */}
            <Route path="/for-users" element={<CaraKerjaPengguna />} />
            <Route path="/technology" element={<CaraKerjaTeknologiRVM />} />
            <Route
              path="/location-management"
              element={<CaraKerjaKelolaLokasi />}
            />
            <Route
              path="/field-partners"
              element={<CaraKerjaMitraLapangan />}
            />

            {/* Detail Page */}
            {/* News Detail Page */}
            <Route path="/news/:id" element={<NewsDetail />} />
            {/* All News Page */}
            <Route path="/all-news" element={<AllNewsPage />} />
            <Route path="/customer-stories" element={<CustomerStoriesPage />} />
          </Routes>
        </div>
        <Footer />
        <BotAssistant />
      </div>
    </Router>
  );
}
