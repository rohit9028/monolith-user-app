import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import AnnouncementBar from "./AnnouncementBar";
import QuickViewModal from "../components/product/QuickViewModal";
import CompareBar from "../components/compare/CompareBar";
import AiChatbot from "../components/common/AiChatbot";
import { useAuth } from "../hooks/useAuth";
import { useSocket } from "../hooks/useSocket";

const PublicLayout = () => {
  const { token } = useAuth();
  useSocket(token);

  return (
    <div className="min-h-screen flex flex-col pb-16 sm:pb-0 bg-[#090a16] text-white antialiased">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <QuickViewModal />
      <CompareBar />
      <AiChatbot />
    </div>
  );
};

export default PublicLayout;


