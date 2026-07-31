import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiGrid, FiList, FiSliders, FiSearch } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Dropdown from "../components/ui/Dropdown";
import FilterPanel from "../components/ui/FilterPanel";
import Pagination from "../components/ui/Pagination";
import ProductCard from "../components/product/ProductCard";
import EmptyState from "../components/common/EmptyState";
import ApiError from "../components/common/ApiError";
import { ProductGridSkeleton } from "../components/ui/Skeletons";
import Drawer from "../components/ui/Drawer";
import {
  fetchProducts,
  fetchCategories,
  fetchBrands,
  setFilters,
  setPage,
  setViewMode,
  resetFilters,
} from "../redux/slices/productSlice";
import { SORT_OPTIONS } from "../constants";

const ProductListPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { items, categories, brands, pagination, filters, viewMode, status, error } = useSelector(
    (state) => state.products
  );

  // Sync filters from URL query params (e.g. /products?category=x&discounted=true)
  useEffect(() => {
    const urlFilters = Object.fromEntries(searchParams.entries());
    if (Object.keys(urlFilters).length > 0) {
      dispatch(setFilters(urlFilters));
    }
    dispatch(fetchCategories());
    dispatch(fetchBrands());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    dispatch(fetchProducts(filters));
  }, [dispatch, JSON.stringify(filters)]);

  const activeFilterCount = Object.entries(filters).filter(
    ([key, val]) => !["page", "limit", "sort"].includes(key) && val
  ).length;

  return (
    <div
      className="min-h-screen"
      style={{ background: "linear-gradient(135deg, #0f0f1a 0%, #12122a 40%, #0a0a14 100%)" }}
    >
      <SEO title="Shop All Products" description="Browse our full catalog of curated products." />

      {/* Page Header */}
      <div style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="container-app py-6">
          <Breadcrumb items={[{ label: "Shop", to: "/products" }]} />
          <div className="flex items-center justify-between mt-4">
            <h1 className="text-3xl sm:text-4xl font-bold font-display" style={{ color: "#f1f5f9" }}>
              {filters.search ? `Results for "${filters.search}"` : "All Products"}
            </h1>
            {pagination && (
              <p className="text-sm hidden sm:block" style={{ color: "rgba(255,255,255,0.4)" }}>
                {pagination.totalItems} results
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="container-app py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block">
            <div
              className="rounded-2xl p-5 sticky top-24"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <FilterPanel
                categories={categories}
                brands={brands}
                filters={filters}
                onChange={(f) => dispatch(setFilters(f))}
                onReset={() => dispatch(resetFilters())}
              />
            </div>
          </aside>

          {/* Main content */}
          <div>
            {/* Toolbar */}
            <div
              className="flex items-center justify-between pb-4 mb-6 gap-4 flex-wrap"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
            >
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden btn-outline text-xs py-2 px-4 flex items-center gap-2"
              >
                <FiSliders size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>

              <div className="flex items-center gap-3 ml-auto">
                <Dropdown
                  label="Sort"
                  value={filters.sort}
                  onChange={(val) => dispatch(setFilters({ sort: val }))}
                  options={SORT_OPTIONS}
                />
                {/* View mode toggle */}
                <div
                  className="hidden sm:flex items-center overflow-hidden"
                  style={{ border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px" }}
                >
                  <button
                    onClick={() => dispatch(setViewMode("grid"))}
                    aria-label="Grid view"
                    className="p-2.5 transition-all"
                    style={{
                      background: viewMode === "grid" ? "rgba(139,92,246,0.25)" : "transparent",
                      color: viewMode === "grid" ? "#a78bfa" : "rgba(255,255,255,0.45)",
                    }}
                  >
                    <FiGrid size={16} />
                  </button>
                  <button
                    onClick={() => dispatch(setViewMode("list"))}
                    aria-label="List view"
                    className="p-2.5 transition-all"
                    style={{
                      background: viewMode === "list" ? "rgba(139,92,246,0.25)" : "transparent",
                      color: viewMode === "list" ? "#a78bfa" : "rgba(255,255,255,0.45)",
                    }}
                  >
                    <FiList size={16} />
                  </button>
                </div>
              </div>
            </div>

            {status === "loading" && <ProductGridSkeleton count={9} />}

            {status === "failed" && (
              <ApiError message={error} onRetry={() => dispatch(fetchProducts(filters))} />
            )}

            {status === "succeeded" && items.length === 0 && (
              <EmptyState
                icon={FiSearch}
                title="No products found"
                description="Try adjusting your filters or search terms."
                actionLabel="Clear Filters"
                actionTo="/products"
              />
            )}

            {status === "succeeded" && items.length > 0 && (
              <>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-7">
                    {items.map((product) => (
                      <ProductCard key={product._id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div>
                    {items.map((product) => (
                      <ProductCard key={product._id} product={product} layout="list" />
                    ))}
                  </div>
                )}

                <Pagination
                  currentPage={pagination?.currentPage || 1}
                  totalPages={pagination?.totalPages || 1}
                  onPageChange={(page) => dispatch(setPage(page))}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filters"
        side="left"
      >
        <div className="p-5">
          <FilterPanel
            categories={categories}
            brands={brands}
            filters={filters}
            onChange={(f) => dispatch(setFilters(f))}
            onReset={() => dispatch(resetFilters())}
          />
        </div>
      </Drawer>
    </div>
  );
};

export default ProductListPage;
