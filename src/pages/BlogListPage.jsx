import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import SEO from "../components/common/SEO";
import { FiClock, FiUser, FiArrowRight, FiGrid } from "react-icons/fi";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPublicBlogs = async () => {
      try {
        let res;
        try {
          res = await axios.get(`${API_BASE_URL}/cms/public/blogs`);
        } catch {
          res = await axios.get(`${API_BASE_URL}/admin/cms/public/blogs`);
        }
        setBlogs(res.data?.data?.blogs || []);
      } catch (err) {
        console.error("Failed to fetch blogs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPublicBlogs();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-10">
      <SEO title="Blog & Articles — Shopverse Journal" description="Read our latest stories, product guides, and lifestyle news." />

      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full"
          style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.35)", color: "#a78bfa" }}
        >
          <FiGrid size={14} /> E-Store Journal
        </div>
        <h1 className="text-4xl font-extrabold font-display tracking-tight" style={{ color: "#f1f5f9" }}>
          Latest Stories & News
        </h1>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
          Discover product launch announcements, styling tips, tech guides, and company news.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="p-4 h-72 animate-pulse rounded-2xl"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div
          className="text-center py-16 p-8 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-sm font-bold" style={{ color: "#f1f5f9" }}>No blog articles published yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => {
            const coverUrl = typeof blog.coverImage === "string" ? blog.coverImage : blog.coverImage?.url;
            return (
              <Link
                key={blog._id || blog.slug}
                to={`/blogs/${blog.slug}`}
                className="flex flex-col justify-between group transition-all duration-300 overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "20px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(139,92,246,0.4)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(139,92,246,0.15)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  {coverUrl ? (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={coverUrl}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-48 flex items-center justify-center text-4xl"
                      style={{ background: "rgba(139,92,246,0.1)", color: "#a78bfa" }}
                    >
                      📰
                    </div>
                  )}

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-4 text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
                    <span className="flex items-center gap-1">
                      <FiUser size={12} style={{ color: "#a78bfa" }} /> {blog.authorName || "Editorial Team"}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiClock size={12} style={{ color: "#a78bfa" }} /> {blog.readTime || "3 min read"}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display line-clamp-2 transition-colors" style={{ color: "#f1f5f9" }}>
                    {blog.title}
                  </h3>

                  <p className="text-xs line-clamp-3 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {blog.excerpt || blog.content?.substring(0, 120) + "..."}
                  </p>
                </div>
              </div>

              <div
                className="px-6 py-4 flex items-center justify-between text-xs font-bold transition-all"
                style={{ borderTop: "1px solid rgba(255,255,255,0.06)", color: "#a78bfa" }}
              >
                <span>Read Story</span>
                <FiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
        </div>
      )}
    </div>
  );
};

export default BlogListPage;
