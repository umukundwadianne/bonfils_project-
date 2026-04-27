import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Package,
    AlertTriangle,
    Activity,
    FileText,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import API from '../api/axios';
import Loader from '../components/Loader';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalParts: 0,
        lowStock: 0,
        recentOuts: [],
        totalValue: 0
    });

    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [partsRes, outsRes] = await Promise.all([
                    API.get('/spare-parts'),
                    API.get('/stockout')
                ]);

                const parts = partsRes.data;
                const outs = outsRes.data;

                setStats({
                    totalParts: parts.length,
                    lowStock: parts.filter(p => p.quantity < 5).length,
                    recentOuts: outs,
                    totalValue: parts.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0)
                });
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return <Loader />;

    const totalPages = Math.ceil(stats.recentOuts.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const paginatedData = stats.recentOuts.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="max-w-7xl mx-auto py-10 px-6 space-y-8 text-white">

            {/* HEADER */}
            <div>
                <h1 className="text-3xl font-bold">Dashboard Overview</h1>
                <p className="text-slate-400 text-sm mt-1">
                    Inventory system monitoring and stock tracking
                </p>
            </div>

            {/* TOP CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <Card title="Total Spare Parts" value={stats.totalParts} icon={<Package size={18} />} />
                <Card title="Low Stock Items" value={stats.lowStock} icon={<AlertTriangle size={18} />} />

            </div>

            {/* BOTTOM CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <Card title="Stock Transactions" value={stats.recentOuts.length} icon={<Activity size={18} />} />
                <Card title="Inventory Value" value={`${stats.totalValue.toLocaleString()} RWF`} icon={<FileText size={18} />} />

            </div>

            {/* TABLE */}
            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-md">

                <div className="p-4 border-b border-white/10">
                    <h2 className="text-sm font-semibold text-slate-300">
                        Recent Stock Out Records
                    </h2>
                </div>

                <table className="w-full text-sm">
                    <thead className="text-slate-400 text-xs uppercase bg-white/5">
                        <tr>
                            <th className="p-3 text-left">Part</th>
                            <th className="p-3 text-right">Qty</th>
                            <th className="p-3 text-right">Total</th>
                            <th className="p-3 text-right">Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {paginatedData.map((out) => (
                            <tr key={out._id} className="border-t border-white/5 hover:bg-white/5 transition">
                                <td className="p-3 text-white">{out.sparePart?.name}</td>
                                <td className="p-3 text-right text-red-400">
                                    -{out.stockOutQuantity}
                                </td>
                                <td className="p-3 text-right text-slate-300">
                                    {out.stockOutTotalPrice?.toLocaleString()}
                                </td>
                                <td className="p-3 text-right text-slate-500">
                                    {new Date(out.stockOutDate).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* PAGINATION - BOTTOM RIGHT */}
                <div className="flex justify-end items-center gap-2 p-3 border-t border-white/10">

                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className="px-2 py-1 text-xs bg-white/5 rounded disabled:opacity-30 hover:bg-white/10"
                    >
                        <ChevronLeft size={14} />
                    </button>

                    <span className="text-xs text-slate-400">
                        {page} / {totalPages}
                    </span>

                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                        className="px-2 py-1 text-xs bg-white/5 rounded disabled:opacity-30 hover:bg-white/10"
                    >
                        <ChevronRight size={14} />
                    </button>

                </div>
            </div>
        </div>
    );
};

/* ================= CARD ================= */
const Card = ({ title, value, icon }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="
                bg-white/5
                border border-white/10
                rounded-xl
                p-4
                h-[85px]
                flex flex-col justify-between
                backdrop-blur-md
                hover:bg-white/10
                transition
            "
        >
            <div className="flex justify-between items-center text-slate-400 text-xs">
                <span>{title}</span>
                {icon}
            </div>

            <h2 className="text-lg font-bold text-white">{value}</h2>
        </motion.div>
    );
};

export default Dashboard;