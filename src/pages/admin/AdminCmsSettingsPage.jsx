import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import {
  FiFileText,
  FiShield,
  FiHelpCircle,
  FiGrid,
  FiVolume2,
  FiGlobe,
  FiImage,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiEye,
  FiCheckCircle,
  FiRefreshCw,
  FiSearch,
  FiCopy,
  FiExternalLink,
  FiClock,
} from "react-icons/fi";
import {
  fetchPages,
  createPage,
  updatePage,
  deletePage,
  fetchFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  fetchAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  fetchMedia,
  uploadMedia,
  deleteMedia,
} from "../../redux/slices/cmsSlice";
import SEO from "../../components/common/SEO";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";

const AdminCmsSettingsPage = () => {
  const dispatch = useDispatch();
  const { pages, faqs, blogs, announcements, media, loading } = useSelector(
    (state) => state.cms
  );

  const [activeTab, setActiveTab] = useState("pages");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modals & Active Edit State
  const [activePage, setActivePage] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeBlog, setActiveBlog] = useState(null);
  const [activeAnnouncement, setActiveAnnouncement] = useState(null);
  const [previewContent, setPreviewContent] = useState(null);

  const [showFaqModal, setShowFaqModal] = useState(false);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showMediaModal, setShowMediaModal] = useState(false);

  // Forms
  const { register: registerFaq, handleSubmit: handleSubmitFaq, reset: resetFaq } = useForm();
  const { register: registerBlog, handleSubmit: handleSubmitBlog, reset: resetBlog } = useForm();
  const { register: registerAnn, handleSubmit: handleSubmitAnn, reset: resetAnn } = useForm();
  const { register: registerMedia, handleSubmit: handleSubmitMedia, reset: resetMedia } = useForm();
  const { register: registerPage, handleSubmit: handleSubmitPage, reset: resetPage } = useForm();

  useEffect(() => {
    dispatch(fetchPages());
    dispatch(fetchFaqs());
    dispatch(fetchBlogs());
    dispatch(fetchAnnouncements());
    dispatch(fetchMedia());
  }, [dispatch]);

  // Set active page for page editor
  useEffect(() => {
    if (pages && pages.length > 0 && !activePage) {
      setActivePage(pages[0]);
      resetPage(pages[0]);
    }
  }, [pages, activePage, resetPage]);

  const handleSelectPage = (page) => {
    setActivePage(page);
    resetPage(page);
  };

  const handleSavePage = (data) => {
    if (activePage?._id) {
      dispatch(updatePage({ id: activePage._id, ...data }));
    } else {
      dispatch(createPage(data));
    }
  };

  const handleDeletePage = (id) => {
    if (window.confirm("Are you sure you want to delete this page?")) {
      dispatch(deletePage(id));
      if (activePage?._id === id) {
        setActivePage(null);
      }
    }
  };

  // FAQ Handlers
  const handleSaveFaq = (data) => {
    if (activeFaq?._id) {
      dispatch(updateFaq({ id: activeFaq._id, ...data }));
    } else {
      dispatch(createFaq(data));
    }
    setShowFaqModal(false);
    resetFaq({});
    setActiveFaq(null);
  };

  const handleDeleteFaqAction = (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      dispatch(deleteFaq(id));
    }
  };

  // Blog Handlers
  const handleSaveBlog = (data) => {
    if (activeBlog?._id) {
      dispatch(updateBlog({ id: activeBlog._id, ...data }));
    } else {
      dispatch(createBlog(data));
    }
    setShowBlogModal(false);
    resetBlog({});
    setActiveBlog(null);
  };

  const handleDeleteBlogAction = (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      dispatch(deleteBlog(id));
    }
  };

  // Announcement Handlers
  const handleSaveAnnouncement = (data) => {
    if (activeAnnouncement?._id) {
      dispatch(updateAnnouncement({ id: activeAnnouncement._id, ...data }));
    } else {
      dispatch(createAnnouncement(data));
    }
    setShowAnnouncementModal(false);
    resetAnn({});
    setActiveAnnouncement(null);
  };

  const handleDeleteAnnouncementAction = (id) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      dispatch(deleteAnnouncement(id));
    }
  };

  // Media Handlers
  const handleUploadMediaAction = (data) => {
    dispatch(uploadMedia(data));
    setShowMediaModal(false);
    resetMedia({});
  };

  const handleDeleteMediaAction = (id) => {
    if (window.confirm("Remove asset from media library?")) {
      dispatch(deleteMedia(id));
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("URL copied to clipboard!");
  };

  const tabs = [
    { id: "pages", label: "Website Pages", icon: FiFileText },
    { id: "legal", label: "Legal Documents", icon: FiShield },
    { id: "faqs", label: "FAQ Management", icon: FiHelpCircle },
    { id: "blogs", label: "Blog Posts", icon: FiGrid },
    { id: "announcements", label: "Announcement Center", icon: FiVolume2 },
    { id: "seo", label: "SEO Settings", icon: FiGlobe },
    { id: "media", label: "Media Library", icon: FiImage },
  ];

  const filteredFaqs = faqs.filter((f) => {
    const matchesCategory = selectedCategory === "all" || f.category === selectedCategory;
    const matchesSearch =
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const legalPages = pages.filter((p) => p.category === "legal");
  const generalPages = pages.filter((p) => p.category !== "legal");

  return (
    <div className="space-y-6 pb-16 font-sans">
      <SEO
        title="CMS & Legal Settings — E-Commerce Control Panel"
        description="Manage website pages, legal documents, FAQs, blogs, announcements, and media assets."
      />

      {/* Top Admin Settings Navigation Tabs */}
      <AdminSettingsTabs />

      {/* Header Banner */}
      <div className="bg-white border border-line p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-ink text-white text-xs font-bold uppercase tracking-widest mb-3">
            <FiFileText size={14} /> Module 8: Content & Legal Management
          </div>
          <h1 className="text-3xl font-bold font-display text-ink tracking-tight">
            CMS, Policy & Legal Control Hub
          </h1>
          <p className="text-muted text-sm mt-1 max-w-2xl">
            Live management of store pages, terms of service, privacy policy, FAQs, promotional announcements, blog content, and media assets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              dispatch(fetchPages());
              dispatch(fetchFaqs());
              dispatch(fetchBlogs());
              dispatch(fetchAnnouncements());
              dispatch(fetchMedia());
            }}
            className="px-4 py-2 bg-paper border border-line hover:border-ink font-bold text-xs uppercase tracking-wider text-ink flex items-center gap-2 transition"
          >
            <FiRefreshCw size={14} /> Refresh Data
          </button>
        </div>
      </div>

      {/* Tab Controls */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-line">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs uppercase tracking-wider whitespace-nowrap transition border ${
                isActive
                  ? "bg-ink text-white border-ink shadow-md"
                  : "bg-white border-line text-ink hover:bg-paper hover:border-ink/40"
              }`}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: WEBSITE PAGES */}
      {activeTab === "pages" && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar Page List */}
          <div className="lg:col-span-1 bg-white border border-line p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-bold font-display text-sm text-ink uppercase tracking-wider">
                Store Pages ({generalPages.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  const newP = { title: "New Page", slug: "new-page", category: "general", content: "<p>Page content here...</p>" };
                  setActivePage(newP);
                  resetPage(newP);
                }}
                className="p-1.5 bg-paper border border-line text-ink hover:bg-ink hover:text-white transition"
              >
                <FiPlus size={14} />
              </button>
            </div>

            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {generalPages.map((page) => (
                <button
                  key={page._id || page.slug}
                  onClick={() => handleSelectPage(page)}
                  className={`w-full text-left p-3 text-xs font-semibold border transition flex items-center justify-between ${
                    activePage?.slug === page.slug
                      ? "bg-ink text-white border-ink shadow-sm"
                      : "bg-white border-line text-ink hover:bg-paper"
                  }`}
                >
                  <span className="truncate">{page.title}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 font-bold uppercase ${
                      page.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {page.status}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Editor Area */}
          <div className="lg:col-span-3 bg-white border border-line p-6 space-y-6">
            {activePage ? (
              <form onSubmit={handleSubmitPage(handleSavePage)} className="space-y-6">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div>
                    <h2 className="text-lg font-bold font-display text-ink">
                      Editing: {activePage.title}
                    </h2>
                    <p className="text-xs text-muted">URL Slug: /{activePage.slug}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {activePage._id && (
                      <button
                        type="button"
                        onClick={() => handleDeletePage(activePage._id)}
                        className="px-3 py-1.5 bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-600 hover:text-white text-xs font-bold uppercase transition flex items-center gap-1"
                      >
                        <FiTrash2 size={13} /> Delete
                      </button>
                    )}
                    <button
                      type="submit"
                      className="px-5 py-2 bg-ink text-white text-xs font-bold uppercase tracking-wider hover:bg-black shadow-md transition flex items-center gap-2"
                    >
                      <FiCheckCircle size={14} /> Save Page Content
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Page Title</label>
                    <input
                      type="text"
                      {...registerPage("title", { required: true })}
                      className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">URL Slug</label>
                    <input
                      type="text"
                      {...registerPage("slug", { required: true })}
                      className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Category</label>
                    <select
                      {...registerPage("category")}
                      className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                    >
                      <option value="general">General Page</option>
                      <option value="legal">Legal Document</option>
                      <option value="help">Help & Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Publish Status</label>
                    <select
                      {...registerPage("status")}
                      className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft Mode</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink">HTML & Rich Text Content</label>
                    <button
                      type="button"
                      onClick={() => setPreviewContent(activePage.content)}
                      className="text-xs font-bold text-ink underline flex items-center gap-1 hover:text-black"
                    >
                      <FiEye size={13} /> Preview HTML Live
                    </button>
                  </div>
                  <textarea
                    rows={12}
                    {...registerPage("content", { required: true })}
                    className="w-full p-3 border border-line text-xs font-mono text-ink focus:border-ink outline-none leading-relaxed"
                    placeholder="<h1>Heading</h1><p>Enter HTML or Rich Content...</p>"
                  />
                </div>
              </form>
            ) : (
              <p className="text-xs text-muted">Select a page from the sidebar to start editing content.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: LEGAL DOCUMENTS */}
      {activeTab === "legal" && (
        <div className="bg-white border border-line p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2">
                <FiShield className="text-ink" /> Legal Documents & Version History
              </h2>
              <p className="text-xs text-muted mt-1">
                Manage Terms of Service, Privacy Policy, Shipping & Return Policies, and review past version history snapshots.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {legalPages.map((policy) => (
              <div key={policy._id || policy.slug} className="border border-line p-5 bg-paper flex flex-col justify-between space-y-4 hover:border-ink transition">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-ink text-white px-2 py-0.5">
                      v{policy.version || 1}
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <FiClock size={12} /> {new Date(policy.updatedAt || Date.now()).toLocaleDateString("en-IN")}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-ink font-display">{policy.title}</h3>
                  <p className="text-xs text-muted line-clamp-3 leading-relaxed">
                    {policy.content.replace(/<[^>]*>?/gm, "")}
                  </p>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePage(policy);
                      resetPage(policy);
                      setActiveTab("pages");
                    }}
                    className="text-xs font-bold text-ink hover:underline flex items-center gap-1"
                  >
                    <FiEdit size={13} /> Edit Policy
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewContent(policy.content)}
                    className="text-xs font-bold text-muted hover:text-ink flex items-center gap-1"
                  >
                    <FiEye size={13} /> View Content
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: FAQ MANAGEMENT */}
      {activeTab === "faqs" && (
        <div className="bg-white border border-line p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2">
                <FiHelpCircle className="text-ink" /> FAQ Center Management
              </h2>
              <p className="text-xs text-muted mt-0.5">Organize customer support FAQs by category.</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveFaq(null);
                resetFaq({});
                setShowFaqModal(true);
              }}
              className="px-4 py-2 bg-ink text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-black transition shadow-sm"
            >
              <FiPlus size={14} /> Add New FAQ
            </button>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <FiSearch className="absolute left-3 top-3 text-muted" size={15} />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
              {["all", "General", "Shipping", "Returns", "Payment", "Orders", "Account"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? "bg-ink text-white border-ink"
                      : "bg-paper text-ink border-line hover:border-ink/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Table */}
          <div className="overflow-x-auto border border-line">
            <table className="w-full text-left text-xs">
              <thead className="bg-paper font-bold uppercase tracking-wider text-ink border-b border-line">
                <tr>
                  <th className="p-3">Order</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Question</th>
                  <th className="p-3">Answer</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredFaqs.map((faq) => (
                  <tr key={faq._id} className="hover:bg-paper/50 transition">
                    <td className="p-3 font-mono font-bold text-ink">{faq.order}</td>
                    <td className="p-3 font-bold uppercase text-[10px]">
                      <span className="bg-paper border border-line px-2 py-0.5 text-ink">{faq.category}</span>
                    </td>
                    <td className="p-3 font-bold text-ink max-w-xs truncate">{faq.question}</td>
                    <td className="p-3 text-muted max-w-md truncate">{faq.answer}</td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveFaq(faq);
                          resetFaq(faq);
                          setShowFaqModal(true);
                        }}
                        className="p-1.5 bg-paper border border-line text-ink hover:bg-ink hover:text-white transition"
                      >
                        <FiEdit size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteFaqAction(faq._id)}
                        className="p-1.5 bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-600 hover:text-white transition"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: BLOG MANAGEMENT */}
      {activeTab === "blogs" && (
        <div className="bg-white border border-line p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2">
                <FiGrid className="text-ink" /> Blog & Article Management
              </h2>
              <p className="text-xs text-muted mt-0.5">Publish articles, announcements, and promotional guides.</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveBlog(null);
                resetBlog({});
                setShowBlogModal(true);
              }}
              className="px-4 py-2 bg-ink text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-black transition shadow-sm"
            >
              <FiPlus size={14} /> Create Blog Post
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div key={blog._id} className="border border-line bg-paper flex flex-col justify-between overflow-hidden group hover:border-ink transition">
                <div className="aspect-video relative overflow-hidden bg-slate-200">
                  <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  {blog.isFeatured && (
                    <span className="absolute top-2 left-2 bg-amber-500 text-white font-bold text-[9px] uppercase tracking-wider px-2 py-0.5">
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-muted uppercase font-bold">
                    <span>{blog.category}</span>
                    <span>{new Date(blog.publishedAt || Date.now()).toLocaleDateString("en-IN")}</span>
                  </div>

                  <h3 className="font-bold text-sm text-ink font-display group-hover:text-black transition">{blog.title}</h3>
                  <p className="text-xs text-muted line-clamp-2 leading-relaxed">{blog.excerpt}</p>
                </div>

                <div className="p-4 border-t border-line bg-white flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveBlog(blog);
                      resetBlog(blog);
                      setShowBlogModal(true);
                    }}
                    className="text-xs font-bold text-ink hover:underline flex items-center gap-1"
                  >
                    <FiEdit size={13} /> Edit Article
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteBlogAction(blog._id)}
                    className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
                  >
                    <FiTrash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ANNOUNCEMENT CENTER */}
      {activeTab === "announcements" && (
        <div className="bg-white border border-line p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2">
                <FiVolume2 className="text-ink" /> Store Announcements & Banners
              </h2>
              <p className="text-xs text-muted mt-0.5">Manage top bar announcements, offer popups, and homepage promo banners.</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveAnnouncement(null);
                resetAnn({});
                setShowAnnouncementModal(true);
              }}
              className="px-4 py-2 bg-ink text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-black transition shadow-sm"
            >
              <FiPlus size={14} /> New Announcement
            </button>
          </div>

          <div className="space-y-4">
            {announcements.map((ann) => (
              <div
                key={ann._id}
                style={{ backgroundColor: ann.backgroundColor || "#4F46E5", color: ann.textColor || "#FFFFFF" }}
                className="p-4 border border-line shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 transition"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-black/20 text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5">
                      {ann.type}
                    </span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 ${ann.isActive ? "bg-emerald-500 text-white" : "bg-gray-500 text-white"}`}>
                      {ann.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <h4 className="font-bold text-base font-display">{ann.title}</h4>
                  <p className="text-xs opacity-90">{ann.message}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveAnnouncement(ann);
                      resetAnn(ann);
                      setShowAnnouncementModal(true);
                    }}
                    className="px-3 py-1.5 bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-gray-100 transition"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteAnnouncementAction(ann._id)}
                    className="px-3 py-1.5 bg-black/40 text-white font-bold text-xs uppercase tracking-wider hover:bg-black transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: SEO SETTINGS */}
      {activeTab === "seo" && (
        <div className="bg-white border border-line p-6 space-y-6">
          <div className="border-b border-line pb-4">
            <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2">
              <FiGlobe className="text-ink" /> Global Storefront SEO & Search Metadata
            </h2>
            <p className="text-xs text-muted mt-1">Configure default Meta Title, Meta Description, OpenGraph Preview image, and Canonical URLs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Global Meta Title</label>
              <input
                type="text"
                defaultValue="Monolith E-Commerce Store — Premium Online Shopping India"
                className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Canonical Site URL</label>
              <input
                type="text"
                defaultValue="https://estore-monolith.vercel.app"
                className="w-full p-2.5 border border-line text-xs font-mono text-ink focus:border-ink outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Global Meta Description</label>
              <textarea
                rows={3}
                defaultValue="Shop the latest fashion, electronics, and lifestyle products at best prices with 7-day easy returns and fast pan-India delivery."
                className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Global Meta Keywords</label>
              <input
                type="text"
                defaultValue="e-commerce, online shopping, electronics, clothing, fast delivery, india"
                className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">OpenGraph Sharing Banner URL</label>
              <input
                type="text"
                defaultValue="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200"
                className="w-full p-2.5 border border-line text-xs font-mono text-ink focus:border-ink outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: MEDIA LIBRARY */}
      {activeTab === "media" && (
        <div className="bg-white border border-line p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2">
                <FiImage className="text-ink" /> Media Library & Upload Assets
              </h2>
              <p className="text-xs text-muted mt-0.5">Upload and manage promotional banners, product images, and document PDFs.</p>
            </div>

            <button
              type="button"
              onClick={() => {
                resetMedia({});
                setShowMediaModal(true);
              }}
              className="px-4 py-2 bg-ink text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-black transition shadow-sm"
            >
              <FiPlus size={14} /> Upload Media Asset
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {media.map((item) => (
              <div key={item._id} className="border border-line bg-paper p-2 flex flex-col justify-between group space-y-2 relative">
                <div className="aspect-square bg-slate-200 overflow-hidden relative">
                  <img src={item.url} alt={item.filename} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-ink truncate">{item.filename}</p>
                  <p className="text-[9px] text-muted uppercase font-bold">{item.category}</p>
                </div>

                <div className="flex items-center justify-between border-t border-line pt-2">
                  <button
                    type="button"
                    onClick={() => copyToClipboard(item.url)}
                    className="text-[10px] font-bold text-ink hover:underline flex items-center gap-1"
                  >
                    <FiCopy size={11} /> Copy URL
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteMediaAction(item._id)}
                    className="text-[10px] font-bold text-rose-600 hover:underline"
                  >
                    <FiTrash2 size={11} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: FAQ CREATE / EDIT */}
      {showFaqModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-line p-6 max-w-lg w-full shadow-2xl space-y-4">
            <h3 className="text-base font-bold font-display text-ink uppercase tracking-wider">
              {activeFaq ? "Edit FAQ" : "Create New FAQ"}
            </h3>

            <form onSubmit={handleSubmitFaq(handleSaveFaq)} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Question</label>
                <input
                  type="text"
                  {...registerFaq("question", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Category</label>
                <select
                  {...registerFaq("category")}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                >
                  <option value="General">General</option>
                  <option value="Shipping">Shipping</option>
                  <option value="Returns">Returns</option>
                  <option value="Payment">Payment</option>
                  <option value="Orders">Orders</option>
                  <option value="Account">Account</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Display Order</label>
                <input
                  type="number"
                  {...registerFaq("order")}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Answer</label>
                <textarea
                  rows={4}
                  {...registerFaq("answer", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowFaqModal(false)}
                  className="px-4 py-2 bg-paper border border-line text-xs font-bold uppercase text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-ink text-white text-xs font-bold uppercase tracking-wider hover:bg-black"
                >
                  Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: BLOG CREATE / EDIT */}
      {showBlogModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-line p-6 max-w-2xl w-full shadow-2xl space-y-4 my-8">
            <h3 className="text-base font-bold font-display text-ink uppercase tracking-wider">
              {activeBlog ? "Edit Blog Post" : "Create New Blog Post"}
            </h3>

            <form onSubmit={handleSubmitBlog(handleSaveBlog)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Title</label>
                  <input
                    type="text"
                    {...registerBlog("title", { required: true })}
                    className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Cover Image URL</label>
                  <input
                    type="text"
                    {...registerBlog("coverImage")}
                    className="w-full p-2.5 border border-line text-xs font-mono text-ink focus:border-ink outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Category</label>
                  <input
                    type="text"
                    placeholder="e.g. News, Tech, Guides"
                    {...registerBlog("category")}
                    className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Status</label>
                  <select
                    {...registerBlog("status")}
                    className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">URL Slug (Optional)</label>
                  <input
                    type="text"
                    placeholder="custom-url-slug"
                    {...registerBlog("slug")}
                    className="w-full p-2.5 border border-line text-xs font-mono text-ink focus:border-ink outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Excerpt</label>
                <textarea
                  rows={2}
                  {...registerBlog("excerpt", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                  placeholder="Short summary of the article..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Article Body (HTML/RichText)</label>
                <textarea
                  rows={6}
                  {...registerBlog("content", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-mono text-ink focus:border-ink outline-none"
                  placeholder="Full article content (HTML supported)..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBlogModal(false)}
                  className="px-4 py-2 bg-paper border border-line text-xs font-bold uppercase text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-ink text-white text-xs font-bold uppercase tracking-wider hover:bg-black"
                >
                  Save Blog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ANNOUNCEMENT CREATE / EDIT */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-line p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-base font-bold font-display text-ink uppercase tracking-wider">
              {activeAnnouncement ? "Edit Announcement" : "Create Announcement"}
            </h3>

            <form onSubmit={handleSubmitAnn(handleSaveAnnouncement)} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Title</label>
                <input
                  type="text"
                  {...registerAnn("title", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Message</label>
                <textarea
                  rows={3}
                  {...registerAnn("message", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Type</label>
                  <select
                    {...registerAnn("type")}
                    className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                  >
                    <option value="bar">Top Announcement Bar</option>
                    <option value="popup">Offer Popup</option>
                    <option value="banner">Promo Banner</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Background Color</label>
                  <input
                    type="color"
                    {...registerAnn("backgroundColor")}
                    className="w-full h-9 border border-line cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAnnouncementModal(false)}
                  className="px-4 py-2 bg-paper border border-line text-xs font-bold uppercase text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-ink text-white text-xs font-bold uppercase tracking-wider hover:bg-black"
                >
                  Save Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: MEDIA UPLOAD */}
      {showMediaModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-line p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-base font-bold font-display text-ink uppercase tracking-wider">
              Add Asset to Media Library
            </h3>

            <form onSubmit={handleSubmitMedia(handleUploadMediaAction)} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Filename / Label</label>
                <input
                  type="text"
                  {...registerMedia("filename", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-medium text-ink focus:border-ink outline-none"
                  placeholder="e.g. promo_banner_summer.jpg"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">Media URL</label>
                <input
                  type="text"
                  {...registerMedia("url", { required: true })}
                  className="w-full p-2.5 border border-line text-xs font-mono text-ink focus:border-ink outline-none"
                  placeholder="https://..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowMediaModal(false)}
                  className="px-4 py-2 bg-paper border border-line text-xs font-bold uppercase text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-ink text-white text-xs font-bold uppercase tracking-wider hover:bg-black"
                >
                  Add Media Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: HTML LIVE PREVIEW */}
      {previewContent && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-line p-6 max-w-3xl w-full shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-bold font-display text-sm text-ink uppercase tracking-wider flex items-center gap-2">
                <FiEye /> HTML Live Content Preview
              </h3>
              <button
                type="button"
                onClick={() => setPreviewContent(null)}
                className="px-3 py-1 bg-paper border border-line text-xs font-bold uppercase text-ink"
              >
                Close Preview
              </button>
            </div>

            <div
              className="prose max-w-none text-xs leading-relaxed text-ink p-4 border border-line bg-paper max-h-[500px] overflow-y-auto"
              dangerouslySetInnerHTML={{ __html: previewContent }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCmsSettingsPage;
