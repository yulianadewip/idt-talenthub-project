import Navbar from "../../components/Navbar";
import Header from "./Header";
import KategoriPekerjaan from "./KategoriPekerjaan";
import CaraKerja from "./CaraKerja";
import RekomendasiPekerjaan from "./RekomendasiPekerjaan";
import Karir from "./Karir";
import Mitra from "./Mitra";
import Map from "../../components/Map";
import Footer from "../../components/Footer";

export default function Beranda() {
    return (
        <div>
            <Navbar />
            <Header />
            <KategoriPekerjaan />
            <CaraKerja />
            <RekomendasiPekerjaan />
            <Karir /> 
            <Mitra /> 
            <Map /> 
            <Footer />
        </div>
    );
}