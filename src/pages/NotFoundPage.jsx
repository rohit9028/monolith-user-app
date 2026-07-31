import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SEO from "../components/common/SEO";

const NotFoundPage = () => (
  <div
    className="min-h-screen flex items-center justify-center relative overflow-hidden"
    style={{ background: "linear-gradient(135deg, #0f0f1a 0%, #12122a 50%, #0a0a14 100%)" }}
  >
    <SEO title="Page Not Found" />

    {/* Ambient glows */}
    <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", filter: "blur(50px)" }} />
    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)", filter: "blur(40px)" }} />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-center px-4 relative z-10"
    >
      <p className="font-bold tracking-widest text-sm" style={{ color: "rgba(139,92,246,0.8)" }}>ERROR 404</p>
      <h1
        className="text-8xl sm:text-[10rem] font-black font-display mt-2 leading-none"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(139,92,246,0.4))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        404
      </h1>
      <h2 className="text-3xl font-bold font-display mt-2" style={{ color: "#f1f5f9" }}>Lost in space.</h2>
      <p className="mt-4 max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        Back to Home
      </Link>
    </motion.div>
  </div>
);

export default NotFoundPage;
