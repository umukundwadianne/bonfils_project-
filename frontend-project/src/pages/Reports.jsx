import { useEffect, useState } from "react";
import API from "../api/axios";

const getLocalDateValue = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().split("T")[0];
};

const today = getLocalDateValue();

const Reports = () => {
  const [reportDate, setReportDate] = useState(today);
  const [statusRows, setStatusRows] = useState([]);
  const [stockOutRows, setStockOutRows] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState("status");

  const [statusPage, setStatusPage] = useState(1);
  const [stockPage, setStockPage] = useState(1);
  const rowsPerPage = 5;

  const loadReports = async (date = reportDate) => {
    setLoading(true);
    try {
      const [statusRes, stockRes] = await Promise.all([
        API.get("/reports/daily-stock-status", { params: { date } }),
        API.get("/reports/daily-stock-out", { params: { date } }),
      ]);

      setStatusRows(statusRes.data.report || []);
      setStockOutRows(stockRes.data.records || []);
      setSummary(stockRes.data.summary || {});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports(today);
  }, []);

  const paginate = (data, page) => {
    const start = (page - 1) * rowsPerPage;
    return data.slice(start, start + rowsPerPage);
  };

  const totalPages = (data) => Math.ceil(data.length / rowsPerPage);

  // ================= EXPORT FUNCTION =================
  const exportCSV = (data, filename) => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]);

    const csvRows = [
      headers.join(","),
      ...data.map(row =>
        headers.map(field => {
          const value =
            typeof row[field] === "object"
              ? JSON.stringify(row[field])
              : row[field];
          return `"${value ?? ""}"`;
        }).join(",")
      ),
    ];

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 space-y-8 text-white">

      {/* HEADER */}
      <div>
        <h2 className="text-3xl font-bold">Reports Dashboard</h2>
        <p className="text-slate-400 text-sm">
          Inventory system monitoring and stock tracking
        </p>
      </div>

      {/* CONTROLS */}
      <div className="flex flex-wrap items-center gap-3">

        {/* TOGGLE */}
        <div className="flex bg-white/5 rounded-lg p-1">
          <button
            onClick={() => setActiveTab("status")}
            className={`px-4 py-2 text-sm rounded ${
              activeTab === "status"
                ? "bg-primary-500"
                : "text-slate-400"
            }`}
          >
            Daily
          </button>

          <button
            onClick={() => setActiveTab("stock")}
            className={`px-4 py-2 text-sm rounded ${
              activeTab === "stock"
                ? "bg-primary-500"
                : "text-slate-400"
            }`}
          >
            Stock Out
          </button>
        </div>

        {/* DATE */}
        <input
          type="date"
          className="input-field w-[160px]"
          value={reportDate}
          onChange={(e) => setReportDate(e.target.value)}
        />

        {/* GENERATE */}
        <button
          onClick={() => loadReports(reportDate)}
          className="btn-primary px-5"
        >
          {loading ? "Loading..." : "Generate"}
        </button>

        {/* EXPORT BUTTONS */}
        <button
          onClick={() => exportCSV(statusRows, "daily-status")}
          className="px-4 py-2 bg-white/10 rounded text-sm"
        >
          Export Status
        </button>

        <button
          onClick={() => exportCSV(stockOutRows, "stock-out")}
          className="px-4 py-2 bg-white/10 rounded text-sm"
        >
          Export StockOut
        </button>

      </div>

      {/* ================= STATUS TABLE ================= */}
      {activeTab === "status" && (
        <div className="glass-card p-6">

          <h3 className="font-bold mb-4">Daily Stock Status</h3>

          <table className="w-full text-sm">
            <thead className="text-slate-400 border-b border-white/10">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-right">Stored</th>
                <th className="p-3 text-right">Out</th>
                <th className="p-3 text-right">Remaining</th>
              </tr>
            </thead>

            <tbody>
              {paginate(statusRows, statusPage).map((row, i) => (
                <tr key={i}>
                  <td className="p-3">{row.spareName}</td>
                  <td className="p-3 text-right">{row.storedQuantity}</td>
                  <td className="p-3 text-right text-red-400">{row.stockOutQuantity}</td>
                  <td className="p-3 text-right text-green-400">{row.remainingQuantity}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

      {/* ================= STOCK OUT TABLE ================= */}
      {activeTab === "stock" && (
        <div className="glass-card p-6">

          <h3 className="font-bold mb-4">Stock Out Report</h3>

          <div className="grid grid-cols-3 gap-3 mb-4 text-sm">
            <div>Total: {summary.totalTransactions || 0}</div>
            <div>Qty: {summary.totalStockOutQuantity || 0}</div>
            <div>Amount: {summary.totalAmount || 0}</div>
          </div>

          <table className="w-full text-sm">
            <thead className="text-slate-400 border-b border-white/10">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-right">Qty</th>
                <th className="p-3 text-right">Unit</th>
                <th className="p-3 text-right">Total</th>
                <th className="p-3 text-right">Date</th>
              </tr>
            </thead>

            <tbody>
              {paginate(stockOutRows, stockPage).map((row) => (
                <tr key={row._id}>
                  <td className="p-3">{row.sparePart?.name}</td>
                  <td className="p-3 text-right">{row.stockOutQuantity}</td>
                  <td className="p-3 text-right">{row.stockOutUnitPrice}</td>
                  <td className="p-3 text-right text-green-400">{row.stockOutTotalPrice}</td>
                  <td className="p-3 text-right text-slate-400">
                    {new Date(row.stockOutDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

    </div>
  );
};

export default Reports;