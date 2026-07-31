import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiImage,
  FiZap,
  FiTrendingUp,
  FiSearch,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiCheck,
  FiX,
  FiEye,
  FiPlay,
  FiMove,
  FiClock,
} from "react-icons/fi";
import {
  fetchAdminBanners,
  createBannerAsync,
  updateBannerAsync,
  deleteBannerAsync,
  toggleBannerStatusAsync,
  selectAdminBanners,
} from "../../redux/slices/bannerSlice";
import {
  fetchAdminFlashSales,
  createFlashSaleAsync,
  updateFlashSaleAsync,
  deleteFlashSaleAsync,
  toggleFlashSaleStatusAsync,
  selectAdminFlashSales,
} from "../../redux/slices/flashSaleSlice";
import {
  fetchRecommendationAnalyticsAdmin,
  selectRecommendationAnalytics,
} from "../../redux/slices/recommendationSlice";
import {
  fetchSearchAnalyticsAdmin,
  selectSearchAnalytics,
} from "../../redux/slices/searchSlice";
import { fetchProducts } from "../../redux/slices/productSlice";
import Loader from "../../components/ui/Loader";

const AdminStorefrontPage = () => {
  const dispatch = useDispatch();
  const banners = useSelector(selectAdminBanners);
  const flashSales = useSelector(selectAdminFlashSales);
  const recAnalytics = useSelector(selectRecommendationAnalytics);
  const searchAnalytics = useSelector(selectSearchAnalytics);
  const { items: allCatalogProducts } = useSelector((state) => state.products);

  const [activeTab, setActiveTab] = useState("banners"); // banners, flash-sales, analytics
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);

  const [showFlashSaleModal, setShowFlashSaleModal] = useState(false);
  const [editingFlashSale, setEditingFlashSale] = useState(null);
  const [flashProducts, setFlashProducts] = useState([]);
  const [prodSearchText, setProdSearchText] = useState("");
  const [bulkDiscount, setBulkDiscount] = useState(20);

  const applyBulkDiscount = (pct) => {
    const discountVal = Number(pct);
    if (isNaN(discountVal) || discountVal < 0 || discountVal > 100) return;
    setBulkDiscount(discountVal);

    setFlashProducts((prev) =>
      prev.map((p) => {
        const orig = p.originalPrice || 100;
        const computedSale = Math.max(1, Math.round(orig * (1 - discountVal / 100)));
        return {
          ...p,
          salePrice: computedSale,
        };
      })
    );
  };

  // Form states for Banner
  const [bannerForm, setBannerForm] = useState({
    title: "",
    subtitle: "",
    description: "",
    bannerType: "image",
    ctaText: "Shop Now",
    ctaUrl: "/products",
    secondaryCtaText: "",
    secondaryCtaUrl: "",
    priority: 0,
    status: "active",
    desktopImageUrl: "",
    mobileImageUrl: "",
    videoUrl: "",
  });

  // Form states for Flash Sale
  const [flashForm, setFlashForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "active",
    maxQuantityPerUser: 5,
    bannerUrl: "",
  });

  useEffect(() => {
    dispatch(fetchAdminBanners());
    dispatch(fetchAdminFlashSales());
    dispatch(fetchRecommendationAnalyticsAdmin());
    dispatch(fetchSearchAnalyticsAdmin());
    dispatch(fetchProducts({ limit: 100 }));
  }, [dispatch]);

  const handleOpenBannerModal = (banner = null) => {
    if (banner) {
      setEditingBanner(banner);
      setBannerForm({
        title: banner.title || "",
        subtitle: banner.subtitle || "",
        description: banner.description || "",
        bannerType: banner.bannerType || "image",
        ctaText: banner.ctaText || "Shop Now",
        ctaUrl: banner.ctaUrl || "/products",
        secondaryCtaText: banner.secondaryCtaText || "",
        secondaryCtaUrl: banner.secondaryCtaUrl || "",
        priority: banner.priority || 0,
        overlayOpacity: banner.overlayOpacity ?? 0.4,
        status: banner.status || "active",
        desktopImageUrl: banner.desktopImage?.url || "",
        mobileImageUrl: banner.mobileImage?.url || "",
        videoUrl: banner.video?.url || "",
      });
    } else {
      setEditingBanner(null);
      setBannerForm({
        title: "",
        subtitle: "",
        description: "",
        bannerType: "image",
        ctaText: "Shop Now",
        ctaUrl: "/products",
        secondaryCtaText: "",
        secondaryCtaUrl: "",
        priority: 0,
        overlayOpacity: 0.4,
        status: "active",
        desktopImageUrl: "",
        mobileImageUrl: "",
        videoUrl: "",
      });
    }
    setShowBannerModal(true);
  };

  const handleSaveBanner = (e) => {
    e.preventDefault();
    if (editingBanner) {
      dispatch(updateBannerAsync({ id: editingBanner._id, data: bannerForm }));
    } else {
      dispatch(createBannerAsync(bannerForm));
    }
    setShowBannerModal(false);
  };

  const handleOpenFlashModal = (sale = null) => {
    setProdSearchText("");
    if (sale) {
      setEditingFlashSale(sale);
      setFlashForm({
        name: sale.name || "",
        description: sale.description || "",
        startDate: sale.startDate ? new Date(sale.startDate).toISOString().slice(0, 16) : "",
        endDate: sale.endDate ? new Date(sale.endDate).toISOString().slice(0, 16) : "",
        status: sale.status || "active",
        maxQuantityPerUser: sale.maxQuantityPerUser || 5,
        bannerUrl: sale.banner?.url || "",
      });
      setFlashProducts(
        (sale.products || []).map((p) => ({
          productId: p.product?._id || p.product,
          name: p.product?.name || "Catalog Product",
          originalPrice: p.originalPrice || p.product?.price || 100,
          salePrice: p.salePrice || Math.round((p.product?.price || 100) * 0.8),
          saleStock: p.saleStock || 10,
        }))
      );
    } else {
      setEditingFlashSale(null);
      setFlashForm({
        name: "",
        description: "",
        startDate: new Date().toISOString().slice(0, 16),
        endDate: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 16),
        status: "active",
        maxQuantityPerUser: 5,
        bannerUrl: "",
      });
      setFlashProducts([]);
    }
    setShowFlashSaleModal(true);
  };

  const handleSaveFlashSale = async (e) => {
    e.preventDefault();
    const payload = {
      ...flashForm,
      products: flashProducts.map((p) => ({
        productId: p.productId,
        salePrice: Number(p.salePrice),
        saleStock: Number(p.saleStock),
      })),
    };

    if (editingFlashSale) {
      await dispatch(updateFlashSaleAsync({ id: editingFlashSale._id, data: payload }));
    } else {
      await dispatch(createFlashSaleAsync(payload));
    }

    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("flash_sale_updated"));
    }, 0);

    setShowFlashSaleModal(false);
  };

  return (
    <div className="p-6 md:p-10 space-y-8 font-sans">
      {/* Top Header & Overview Metrics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="text-3xl font-black font-display text-ink tracking-tight">Storefront Innovation</h1>
          <p className="text-xs text-muted mt-1">
            Manage Multi-Banner Hero Carousels, Flash Sales & Live Countdowns, Recommendations, and Search Analytics.
          </p>
        </div>
      </div>

      {/* Analytics Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-line p-5 rounded-2xl space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-purple-400">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Active Banners</span>
            <FiImage size={20} />
          </div>
          <p className="text-3xl font-black text-ink">{banners.filter((b) => b.status === "active").length}</p>
          <p className="text-[11px] text-muted">Total campaigns: {banners.length}</p>
        </div>

        <div className="bg-card border border-line p-5 rounded-2xl space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-rose-400">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Flash Sales</span>
            <FiZap size={20} />
          </div>
          <p className="text-3xl font-black text-ink">{flashSales.filter((s) => s.status === "active").length}</p>
          <p className="text-[11px] text-muted">Active deals running</p>
        </div>

        <div className="bg-card border border-line p-5 rounded-2xl space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-emerald-400">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Recommendation CTR</span>
            <FiTrendingUp size={20} />
          </div>
          <p className="text-3xl font-black text-ink">{recAnalytics?.ctr || 0}%</p>
          <p className="text-[11px] text-muted">Conversion: {recAnalytics?.conversionRate || 0}%</p>
        </div>

        <div className="bg-card border border-line p-5 rounded-2xl space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-indigo-400">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Visual & Voice Search</span>
            <FiSearch size={20} />
          </div>
          <p className="text-3xl font-black text-ink">
            {(searchAnalytics?.visualSearches || 0) + (searchAnalytics?.voiceSearches || 0)}
          </p>
          <p className="text-[11px] text-muted">Total query volume: {searchAnalytics?.totalSearches || 0}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-line gap-4">
        <button
          onClick={() => setActiveTab("banners")}
          className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === "banners"
              ? "border-purple-500 text-purple-400"
              : "border-transparent text-muted hover:text-ink"
          }`}
        >
          <FiImage /> Hero Banners ({banners.length})
        </button>
        <button
          onClick={() => setActiveTab("flash-sales")}
          className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === "flash-sales"
              ? "border-purple-500 text-purple-400"
              : "border-transparent text-muted hover:text-ink"
          }`}
        >
          <FiZap /> Flash Sales ({flashSales.length})
        </button>
      </div>

      {/* TAB 1: HERO BANNERS */}
      {activeTab === "banners" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-ink">Homepage Hero Banners & Video Carousels</h2>
            <button onClick={() => handleOpenBannerModal()} className="btn-primary text-xs py-2 flex items-center gap-2">
              <FiPlus /> Create New Banner
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {banners.map((banner) => (
              <div
                key={banner._id}
                className="bg-card border border-line rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="relative h-44 bg-paper border-b border-line overflow-hidden">
                  {banner.bannerType === "video" && banner.video?.url ? (
                    <video src={banner.video.url} autoPlay muted loop className="w-full h-full object-cover" />
                  ) : (
                    <img
                      src={banner.desktopImage?.url || "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"}
                      alt={banner.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span
                    className={`absolute top-3 left-3 text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-md ${
                      banner.status === "active" ? "bg-emerald-600 text-white" : "bg-paper/90 text-muted"
                    }`}
                  >
                    {banner.status}
                  </span>
                  <span className="absolute top-3 right-3 text-[10px] font-bold bg-black/60 text-white px-2 py-0.5 rounded">
                    Priority: {banner.priority}
                  </span>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-purple-400">{banner.subtitle || banner.bannerType}</span>
                    <h3 className="text-sm font-bold text-ink truncate mt-0.5">{banner.title}</h3>
                    <p className="text-xs text-muted line-clamp-2 mt-1">{banner.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted pt-2 border-t border-line">
                    <span>Clicks: {banner.clicks || 0}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => dispatch(toggleBannerStatusAsync(banner._id))}
                        className="p-1.5 border border-line rounded hover:bg-paper"
                        title="Toggle Status"
                      >
                        {banner.status === "active" ? <FiX className="text-rose-400" /> : <FiCheck className="text-emerald-400" />}
                      </button>
                      <button
                        onClick={() => handleOpenBannerModal(banner)}
                        className="p-1.5 border border-line rounded hover:bg-paper text-indigo-400"
                        title="Edit Banner"
                      >
                        <FiEdit />
                      </button>
                      <button
                        onClick={() => dispatch(deleteBannerAsync(banner._id))}
                        className="p-1.5 border border-rose-200/20 text-rose-500 rounded hover:bg-rose-500/10"
                        title="Delete Banner"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: FLASH SALES */}
      {activeTab === "flash-sales" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-ink">Flash Sales & Countdown Campaigns</h2>
            <button onClick={() => handleOpenFlashModal()} className="btn-primary text-xs py-2 flex items-center gap-2">
              <FiPlus /> Create Flash Sale
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {flashSales.map((sale) => (
              <div key={sale._id} className="bg-card border border-line rounded-2xl p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-md ${sale.status === "active" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" : "bg-paper text-muted"}`}>
                      {sale.status}
                    </span>
                    <h3 className="text-base font-bold text-ink mt-1.5">{sale.name}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleOpenFlashModal(sale)} className="p-1.5 border border-line rounded text-indigo-400">
                      <FiEdit />
                    </button>
                    <button
                      onClick={async () => {
                        await dispatch(deleteFlashSaleAsync(sale._id));
                        window.dispatchEvent(new CustomEvent("flash_sale_updated"));
                      }}
                      className="p-1.5 border border-rose-200/20 text-rose-500 rounded"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>

                <div className="text-xs text-muted space-y-1">
                  <p>Start: {new Date(sale.startDate).toLocaleString()}</p>
                  <p>End: {new Date(sale.endDate).toLocaleString()}</p>
                  <p>Products: {sale.products?.length || 0} items</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BANNER MODAL */}
      {showBannerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div className="bg-card border border-line p-6 rounded-3xl max-w-xl w-full space-y-4">
            <h3 className="text-lg font-bold text-ink">{editingBanner ? "Edit Hero Banner" : "Create Hero Banner"}</h3>
            <form onSubmit={handleSaveBanner} className="space-y-4 text-xs">
              <div>
                <label className="label-caps block mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={bannerForm.title}
                  onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                  className="input-field"
                  placeholder="Banner Title"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-caps block mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={bannerForm.subtitle}
                    onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                    className="input-field"
                    placeholder="Subtitle"
                  />
                </div>
                <div>
                  <label className="label-caps block mb-1">Banner Type</label>
                  <select
                    value={bannerForm.bannerType}
                    onChange={(e) => setBannerForm({ ...bannerForm, bannerType: e.target.value })}
                    className="input-field"
                  >
                    <option value="image">Image</option>
                    <option value="video">Short Video</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="label-caps block mb-1">Desktop Image URL or Upload</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={bannerForm.desktopImageUrl}
                    onChange={(e) => setBannerForm({ ...bannerForm, desktopImageUrl: e.target.value })}
                    className="input-field flex-1"
                    placeholder="https://images.unsplash.com/..."
                  />
                  <label className="btn-primary text-xs py-2 px-3 flex items-center gap-1 cursor-pointer shrink-0">
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = () => setBannerForm((prev) => ({ ...prev, desktopImageUrl: reader.result }));
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {bannerForm.bannerType === "video" && (
                <div>
                  <label className="label-caps block mb-1">Promotional Video (MP4 / WebM File or URL)</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={bannerForm.videoUrl}
                      onChange={(e) => setBannerForm({ ...bannerForm, videoUrl: e.target.value })}
                      className="input-field flex-1"
                      placeholder="https://example.com/video.mp4"
                    />
                    <label className="btn-primary text-xs py-2 px-3 flex items-center gap-1 cursor-pointer shrink-0">
                      Upload MP4 Video
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = () => setBannerForm((prev) => ({ ...prev, videoUrl: reader.result }));
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                  <p className="text-[10px] text-muted mt-1">Select an MP4/WebM video file from your computer or paste a Cloudinary video URL.</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-caps block mb-1">CTA Text</label>
                  <input
                    type="text"
                    value={bannerForm.ctaText}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaText: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-caps block mb-1">CTA Target URL</label>
                  <input
                    type="text"
                    value={bannerForm.ctaUrl}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaUrl: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 btn-primary py-2.5">
                  Save Banner
                </button>
                <button type="button" onClick={() => setShowBannerModal(false)} className="flex-1 border border-line py-2.5 rounded-xl">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FLASH SALE MODAL */}
      {showFlashSaleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div className="bg-card border border-line p-6 rounded-3xl max-w-xl w-full space-y-4">
            <h3 className="text-lg font-bold text-ink">{editingFlashSale ? "Edit Flash Sale" : "Create Flash Sale"}</h3>
            <form onSubmit={handleSaveFlashSale} className="space-y-4 text-xs">
              <div>
                <label className="label-caps block mb-1">Sale Name</label>
                <input
                  type="text"
                  required
                  value={flashForm.name}
                  onChange={(e) => setFlashForm({ ...flashForm, name: e.target.value })}
                  className="input-field"
                  placeholder="Midnight Flash Sale"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-caps block mb-1">Start Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={flashForm.startDate}
                    onChange={(e) => setFlashForm({ ...flashForm, startDate: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-caps block mb-1">End Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={flashForm.endDate}
                    onChange={(e) => setFlashForm({ ...flashForm, endDate: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-caps block mb-1">Max Qty Per User</label>
                  <input
                    type="number"
                    min="1"
                    value={flashForm.maxQuantityPerUser}
                    onChange={(e) => setFlashForm({ ...flashForm, maxQuantityPerUser: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-caps block mb-1">Status</label>
                  <select
                    value={flashForm.status}
                    onChange={(e) => setFlashForm({ ...flashForm, status: e.target.value })}
                    className="input-field"
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft / Scheduled</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="label-caps block mb-1">Campaign Banner Image (URL or Upload Local File)</label>
                <div className="flex flex-col sm:flex-row gap-2 items-center">
                  <input
                    type="text"
                    value={flashForm.bannerUrl}
                    onChange={(e) => setFlashForm({ ...flashForm, bannerUrl: e.target.value })}
                    className="input-field flex-1"
                    placeholder="https://images.unsplash.com/... or upload file"
                  />
                  <label className="cursor-pointer px-3 py-2 rounded-xl text-xs font-bold bg-purple-600/30 text-purple-300 border border-purple-500/40 hover:bg-purple-600/50 shrink-0 flex items-center gap-1.5 transition-all">
                    <FiImage size={14} />
                    Upload Image File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setFlashForm({ ...flashForm, bannerUrl: reader.result });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>

                {/* Live Image Preview */}
                {flashForm.bannerUrl && (
                  <div className="mt-2.5 relative rounded-2xl overflow-hidden border border-purple-500/40 h-32 bg-black/40 group">
                    <img
                      src={flashForm.bannerUrl}
                      alt="Campaign Banner Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setFlashForm({ ...flashForm, bannerUrl: "" })}
                        className="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg"
                      >
                        <FiTrash2 size={13} /> Remove Banner
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bulk Campaign Discount Controller */}
              <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                    <FiZap size={14} className="text-purple-400" />
                    Campaign Bulk Discount (% OFF)
                  </label>
                  <span className="text-[10px] text-muted">Auto-calculates sale price for all items</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 bg-black/40 px-2.5 py-1 rounded-xl border border-purple-500/40">
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={bulkDiscount}
                      onChange={(e) => applyBulkDiscount(e.target.value)}
                      className="w-12 bg-transparent text-xs text-purple-300 font-black outline-none"
                    />
                    <span className="text-xs font-black text-purple-400">% OFF</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => applyBulkDiscount(bulkDiscount)}
                    className="px-2.5 py-1.5 rounded-xl text-[10px] font-bold bg-purple-600/30 text-purple-300 border border-purple-500/40 hover:bg-purple-600/50"
                  >
                    Apply to All Items
                  </button>

                  {/* Quick Presets */}
                  <div className="flex items-center gap-1 ml-auto">
                    {[10, 20, 30, 50, 70].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => applyBulkDiscount(preset)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-black transition-all ${
                          bulkDiscount === preset
                            ? "bg-purple-600 text-white shadow-md shadow-purple-600/40"
                            : "bg-white/5 text-muted hover:text-ink hover:bg-white/10"
                        }`}
                      >
                        {preset}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Select Products for Flash Sale */}
              <div className="space-y-2 pt-2 border-t border-line">
                <label className="label-caps block text-purple-400 font-bold">
                  Select Products for Flash Sale ({flashProducts.length} selected)
                </label>

                {/* Search catalog products */}
                <input
                  type="text"
                  placeholder="Search catalog products to add (e.g. Shoe, Shirt, Phone)..."
                  value={prodSearchText}
                  onChange={(e) => setProdSearchText(e.target.value)}
                  className="input-field mb-2"
                />

                {/* Catalog products quick add list */}
                {prodSearchText && (
                  <div className="max-h-36 overflow-y-auto space-y-1 p-2 bg-black/40 rounded-xl border border-purple-500/30">
                    {allCatalogProducts
                      .filter((p) => p.name?.toLowerCase().includes(prodSearchText.toLowerCase()))
                      .slice(0, 10)
                      .map((p) => {
                        const alreadyAdded = flashProducts.some((fp) => fp.productId === p._id);
                        return (
                          <div key={p._id} className="flex items-center justify-between p-1.5 rounded text-xs bg-white/5">
                            <span className="truncate pr-2 font-medium">{p.name} — ₹{p.price}</span>
                            <button
                              type="button"
                              disabled={alreadyAdded}
                              onClick={() => {
                                const calculatedSalePrice = Math.max(1, Math.round(p.price * (1 - bulkDiscount / 100)));
                                setFlashProducts([
                                  ...flashProducts,
                                  {
                                    productId: p._id,
                                    name: p.name,
                                    originalPrice: p.price,
                                    salePrice: calculatedSalePrice,
                                    saleStock: 10,
                                  },
                                ]);
                              }}
                              className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-purple-600 text-white disabled:opacity-40 shrink-0"
                            >
                              {alreadyAdded ? "Added" : `+ Add (${bulkDiscount}% OFF)`}
                            </button>
                          </div>
                        );
                      })}
                  </div>
                )}

                {/* Selected Products List */}
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {flashProducts.length === 0 ? (
                    <p className="text-[11px] text-muted italic">
                      No products added to this campaign yet. Type in search bar above to select products.
                    </p>
                  ) : (
                    flashProducts.map((fp, idx) => (
                      <div key={idx} className="p-2 rounded-xl bg-white/5 border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="flex-1 font-semibold truncate text-ink">{fp.name}</div>
                        <div className="flex items-center gap-2">
                          <div>
                            <span className="text-[9px] text-muted block">Sale Price (₹)</span>
                            <input
                              type="number"
                              min="1"
                              value={fp.salePrice}
                              onChange={(e) => {
                                const updated = [...flashProducts];
                                updated[idx].salePrice = e.target.value;
                                setFlashProducts(updated);
                              }}
                              className="w-20 px-2 py-1 bg-black/40 rounded border border-line text-xs outline-none"
                            />
                          </div>
                          <div>
                            <span className="text-[9px] text-muted block">Sale Stock</span>
                            <input
                              type="number"
                              min="1"
                              value={fp.saleStock}
                              onChange={(e) => {
                                const updated = [...flashProducts];
                                updated[idx].saleStock = e.target.value;
                                setFlashProducts(updated);
                              }}
                              className="w-16 px-2 py-1 bg-black/40 rounded border border-line text-xs outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => setFlashProducts(flashProducts.filter((_, i) => i !== idx))}
                            className="p-1.5 text-rose-400 hover:text-rose-300 mt-3"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 btn-primary py-2.5">
                  Save Flash Sale
                </button>
                <button type="button" onClick={() => setShowFlashSaleModal(false)} className="flex-1 border border-line py-2.5 rounded-xl">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminStorefrontPage;
