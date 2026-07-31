import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import SEO from "../components/common/SEO";
import { FiClock, FiUser, FiArrowLeft, FiTag } from "react-icons/fi";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const BlogDetailsPage = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogDetail = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/cms/public/blogs/${slug}`);
        setBlog(res.data?.data?.blog || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-paper w-3/4 mx-auto"></div>
          <div className="h-64 bg-paper w-full"></div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center font-sans space-y-4">
        <h1 className="text-2xl font-bold text-ink">Blog Article Not Found</h1>
        <p className="text-sm text-muted">The requested article slug does not exist or has been removed.</p>
        <Link to="/blogs" className="inline-block px-4 py-2 bg-ink text-white text-xs font-bold uppercase">
          Back to Blog List
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-8">
      <SEO title={`${blog.title} — Monolith Blog`} description={blog.excerpt} />

      <Link to="/blogs" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink hover:underline">
        <FiArrowLeft size={14} /> Back to All Articles
      </Link>

      <div className="space-y-4 border-b border-line pb-6">
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-muted">
          <span className="bg-paper border border-line px-2.5 py-1 text-ink">{blog.category || "General"}</span>
          <span className="flex items-center gap-1">
            <FiClock size={13} /> {new Date(blog.publishedAt || Date.now()).toLocaleDateString("en-IN")}
          </span>
          <span className="flex items-center gap-1">
            <FiUser size={13} /> {blog.author || "Super Admin"}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-ink tracking-tight">
          {blog.title}
        </h1>

        <p className="text-base text-muted leading-relaxed font-medium">
          {blog.excerpt}
        </p>
      </div>

      {(() => {
        const coverUrl = typeof blog.coverImage === "string" ? blog.coverImage : blog.coverImage?.url;
        return coverUrl ? (
          <div className="aspect-video w-full overflow-hidden border border-line bg-paper">
            <img src={coverUrl} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        ) : null;
      })()}

      {/* HTML Content Body */}
      <div
        className="prose max-w-none text-sm text-ink leading-relaxed space-y-4"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      {/* Tags */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="pt-6 border-t border-line flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1">
            <FiTag size={13} /> Tags:
          </span>
          {blog.tags.map((tag) => (
            <span key={tag} className="text-xs font-semibold bg-paper border border-line px-2.5 py-1 text-ink">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogDetailsPage;
