import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchReportData,
  exportReportFile,
  selectSalesReport,
  selectProductReport,
  selectCustomerReport,
  selectOrderReport,
  selectRevenueReport,
  selectReportLoading,
  selectExportLoading,
} from "../../redux/slices/reportSlice";
import {
  FiDownload,
  FiBarChart2,
  FiFileText,
  FiDollarSign,
  FiShoppingBag,
  FiPercent,
  FiUsers,
} from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import { formatCurrency, formatDate } from "../../utils/formatters";

const AdminReportsPage = () => {
  const dispatch = useDispatch();
  const loading = useSelector(selectReportLoading);
  const exportLoading = useSelector(selectExportLoading);

  const salesReport = useSelector(selectSalesReport);
  const productReport = useSelector(selectProductReport);
  const customerReport = useSelector(selectCustomerReport);
  const orderReport = useSelector(selectOrderReport);
  const revenueReport = useSelector(selectRevenueReport);

  const [reportType, setReportType] = useState("sales"); // 'sales', 'products', 'customers', 'orders', 'revenue'
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toISOString().split("T")[0];
  });
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split("T")[0]);

  useEffect(() => {
    dispatch(fetchReportData({ type: reportType, params: { startDate, endDate } }));
  }, [dispatch, reportType, startDate, endDate]);

  const handleExport = (format) => {
    dispatch(exportReportFile({ type: reportType, format, params: { startDate, endDate } }));
  };

  // Get active report records
  const reportData = (() => {
    if (reportType === "sales") return salesReport?.data || [];
    if (reportType === "products") return productReport || [];
    if (reportType === "customers") return customerReport || [];
    if (reportType === "orders") return orderReport || [];
    if (reportType === "revenue") return revenueReport?.daily || [];
    return [];
  })();

  return (
    <div className="space-y-6 text-slate-100">
      <SEO title="Admin Reports Center" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2.5">
            <FiBarChart2 className="text-purple-400" /> Reports & Business Analytics Center
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Generate, filter, and export detailed business performance metrics & CSV/PDF reports
          </p>
        </div>
      </div>

      {/* Configuration Panel */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-4 gap-4 items-end shadow-xl">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
            Report Type
          </label>
          <select
            className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 shadow-sm"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="sales" className="bg-[#13111c]">Sales & Transactions</option>
            <option value="products" className="bg-[#13111c]">Product Performance</option>
            <option value="customers" className="bg-[#13111c]">Customer Spending</option>
            <option value="orders" className="bg-[#13111c]">Orders Status Summary</option>
            <option value="revenue" className="bg-[#13111c]">Daily Revenue & Methods</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
            Start Date
          </label>
          <input
            type="date"
            className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-purple-500 shadow-sm"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
            End Date
          </label>
          <input
            type="date"
            className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-purple-500 shadow-sm"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        {/* Download Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleExport("csv")}
            disabled={exportLoading}
            className="flex-1 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
          >
            <FiDownload className="text-purple-400" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => handleExport("pdf")}
            disabled={exportLoading}
            className="flex-1 px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-lg shadow-purple-600/30"
          >
            <FiFileText /> Export PDF
          </button>
        </div>
      </div>

      {/* KPI Summaries for Sales Report */}
      {reportType === "sales" && salesReport?.summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
            <div>
              <p className="text-xs text-slate-400 font-medium">Total Revenue</p>
              <p className="text-2xl font-extrabold text-white mt-1">
                {formatCurrency(salesReport.summary.totalRevenue || salesReport.summary.totalSales)}
              </p>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <FiDollarSign size={20} />
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
            <div>
              <p className="text-xs text-slate-400 font-medium">Tax Collected</p>
              <p className="text-2xl font-extrabold text-indigo-400 mt-1">
                {formatCurrency(salesReport.summary.totalTax)}
              </p>
            </div>
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
              <FiPercent size={20} />
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
            <div>
              <p className="text-xs text-slate-400 font-medium">Discounts Issued</p>
              <p className="text-2xl font-extrabold text-rose-400 mt-1">
                {formatCurrency(salesReport.summary.totalDiscount)}
              </p>
            </div>
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
              <FiPercent size={20} />
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
            <div>
              <p className="text-xs text-slate-400 font-medium">Order Counts</p>
              <p className="text-2xl font-extrabold text-amber-400 mt-1">
                {salesReport.summary.orderCount}
              </p>
            </div>
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <FiShoppingBag size={20} />
            </div>
          </div>
        </div>
      )}

      {/* Main Table View */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl">
        <div className="p-4 border-b border-purple-500/20 bg-purple-950/30 flex items-center justify-between">
          <div className="font-extrabold text-white text-sm flex items-center gap-2">
            <FiBarChart2 className="text-purple-400" /> Report Preview ({reportData.length} records)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            {loading ? (
              <tbody>
                <tr>
                  <td className="p-16 text-center">
                    <Loader />
                  </td>
                </tr>
              </tbody>
            ) : reportData.length === 0 ? (
              <tbody>
                <tr>
                  <td className="p-16 text-center text-slate-500 italic">
                    No matching records available for the selected dates
                  </td>
                </tr>
              </tbody>
            ) : (
              <>
                {reportType === "sales" && (
                  <>
                    <thead>
                      <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                        <th className="p-4">Order Number</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Items Count</th>
                        <th className="p-4">Tax</th>
                        <th className="p-4">Discount</th>
                        <th className="p-4">Total Amount</th>
                        <th className="p-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {reportData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                          <td className="p-4 font-mono font-bold text-white">#{row.orderNumber}</td>
                          <td className="p-4">
                            <div className="font-bold text-slate-200">{row.customer}</div>
                            <div className="text-xs text-slate-400 font-mono mt-0.5">{row.email}</div>
                          </td>
                          <td className="p-4 font-mono text-slate-300">{row.itemsCount}</td>
                          <td className="p-4 font-mono text-slate-300">{formatCurrency(row.tax)}</td>
                          <td className="p-4 font-mono text-rose-400">{formatCurrency(row.discount)}</td>
                          <td className="p-4 font-mono font-extrabold text-emerald-400">{formatCurrency(row.totalAmount)}</td>
                          <td className="p-4 text-xs font-mono text-slate-400">{formatDate(row.date)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                )}

                {reportType === "products" && (
                  <>
                    <thead>
                      <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                        <th className="p-4">Product Name</th>
                        <th className="p-4">Brand</th>
                        <th className="p-4">Units Sold</th>
                        <th className="p-4">Revenue Generated</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {reportData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                          <td className="p-4 font-bold text-white">{row.name}</td>
                          <td className="p-4 text-purple-300">{row.brand || "E-Shop Store"}</td>
                          <td className="p-4 font-mono font-bold text-slate-200">{row.quantitySold}</td>
                          <td className="p-4 font-mono font-extrabold text-emerald-400">{formatCurrency(row.revenue)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                )}

                {reportType === "customers" && (
                  <>
                    <thead>
                      <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                        <th className="p-4">Customer</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Phone</th>
                        <th className="p-4">Orders</th>
                        <th className="p-4">Lifetime Spending</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {reportData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                          <td className="p-4 font-bold text-white">{row.name}</td>
                          <td className="p-4 font-mono text-slate-300">{row.email}</td>
                          <td className="p-4 font-mono text-slate-400">{row.phone || "N/A"}</td>
                          <td className="p-4 font-mono font-bold text-slate-200">{row.ordersCount}</td>
                          <td className="p-4 font-mono font-extrabold text-emerald-400">{formatCurrency(row.totalSpent)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                )}

                {reportType === "orders" && (
                  <>
                    <thead>
                      <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                        <th className="p-4">Status</th>
                        <th className="p-4">Order Count</th>
                        <th className="p-4">Total Volume</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {reportData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                          <td className="p-4 uppercase font-extrabold text-purple-400">{row._id}</td>
                          <td className="p-4 font-mono font-bold text-slate-200">{row.count}</td>
                          <td className="p-4 font-mono font-extrabold text-emerald-400">{formatCurrency(row.totalAmount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                )}

                {reportType === "revenue" && (
                  <>
                    <thead>
                      <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                        <th className="p-4">Date</th>
                        <th className="p-4">Orders Placed</th>
                        <th className="p-4">Revenue Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {reportData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                          <td className="p-4 font-mono text-slate-300">{row.date}</td>
                          <td className="p-4 font-mono font-bold text-slate-200">{row.orders}</td>
                          <td className="p-4 font-mono font-extrabold text-emerald-400">{formatCurrency(row.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                )}
              </>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReportsPage;
