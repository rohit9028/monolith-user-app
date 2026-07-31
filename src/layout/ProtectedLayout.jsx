import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import AnnouncementBar from "./AnnouncementBar";
import QuickViewModal from "../components/product/QuickViewModal";

const ProtectedLayout = () => {
  return (
    <div className="min-h-screen flex flex-col pb-16 sm:pb-0 bg-[#090a16] text-white antialiased">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <div className="container-app py-6">
          <Outlet />
        </div>
      </main>
      <Footer />
      <BottomNav />
      <QuickViewModal />
    </div>
  );
};

export default ProtectedLayout;
