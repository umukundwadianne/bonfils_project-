import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    PackageSearch,
    Plus,
    X,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { toast } from 'react-toastify';
import API from '../api/axios';

const StockIn = () => {

    const [spareParts, setSpareParts] = useState([]);
    const [stockInList, setStockInList] = useState([]);

    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);

    // ================= PAGINATION =================
    const [page, setPage] = useState(1);
    const itemsPerPage = 5;

    const totalPages = Math.ceil(stockInList.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const paginatedData = stockInList.slice(startIndex, startIndex + itemsPerPage);

    const [formData, setFormData] = useState({
        sparePartId: '',
        stockInQuantity: '',
        stockInDate: new Date().toISOString().split('T')[0]
    });

    // FETCH DATA
    useEffect(() => {
        fetchParts();
        fetchStockIn();
    }, []);

    const fetchParts = async () => {
        try {
            const { data } = await API.get('/spare-parts');
            setSpareParts(data);
        } catch (error) {
            toast.error('Failed to load spare parts');
        }
    };

    const fetchStockIn = async () => {
        try {
            const { data } = await API.get('/stockin');
            setStockInList(data);
        } catch (error) {
            toast.error('Failed to load stock in records');
        }
    };

    // SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await API.post('/stockin', formData);
            toast.success('Stock added successfully');

            setFormData({
                sparePartId: '',
                stockInQuantity: '',
                stockInDate: new Date().toISOString().split('T')[0]
            });

            setShowForm(false);
            fetchStockIn();

        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add stock');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-10 px-6 space-y-10">

            {/* HEADER */}
            <div className="flex justify-between items-center">

                <div>
                    <h2 className="text-3xl font-bold text-white">
                        Stock In Management
                    </h2>
                    <p className="text-slate-400 text-sm">
                        Manage incoming spare parts inventory
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary flex items-center gap-2"
                >
                    {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    {showForm ? 'Close Form' : 'Add New'}
                </button>

            </div>

            {/* FORM */}
            {showForm && (
                <motion.form
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit}
                    className="glass-card p-8 space-y-6"
                >

                    <div>
                        <label className="label-text">Select Spare Part</label>
                        <div className="relative">
                            <PackageSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                            <select
                                className="input-field pl-10"
                                value={formData.sparePartId}
                                onChange={(e) =>
                                    setFormData({ ...formData, sparePartId: e.target.value })
                                }
                                required
                            >
                                <option value="">Choose part...</option>
                                {spareParts.map(part => (
                                    <option key={part._id} value={part._id}>
                                        {part.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="label-text">Stock In Date</label>
                        <input
                            type="date"
                            className="input-field"
                            value={formData.stockInDate}
                            onChange={(e) =>
                                setFormData({ ...formData, stockInDate: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div>
                        <label className="label-text">Quantity</label>
                        <input
                            type="number"
                            className="input-field"
                            value={formData.stockInQuantity}
                            onChange={(e) =>
                                setFormData({ ...formData, stockInQuantity: e.target.value })
                            }
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-3"
                    >
                        {loading ? 'Saving...' : 'Save Stock In'}
                    </button>

                </motion.form>
            )}

            {/* TABLE */}
            <div className="glass-card overflow-hidden">

                <table className="w-full text-left">

                    <thead className="text-slate-400 text-xs uppercase bg-slate-900">
                        <tr>
                            <th className="p-4">Spare Part</th>
                            <th>Quantity</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {paginatedData.map((item, i) => (
                            <tr key={i} className="border-t border-white/5 hover:bg-white/5">

                                <td className="p-4 text-white">
                                    {item.sparePart?.name}
                                </td>

                                <td className="text-primary-400 font-bold">
                                    +{item.stockInQuantity}
                                </td>

                                <td className="text-slate-400">
                                    {new Date(item.stockInDate).toLocaleDateString()}
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

                {/* ================= PAGINATION (BOTTOM RIGHT) ================= */}
                <div className="flex justify-end items-center gap-2 p-3 border-t border-white/10">

                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className="px-2 py-1 text-xs bg-white/5 rounded hover:bg-white/10 disabled:opacity-30"
                    >
                        <ChevronLeft size={14} />
                    </button>

                    <span className="text-xs text-slate-400">
                        {page} / {totalPages || 1}
                    </span>

                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                        className="px-2 py-1 text-xs bg-white/5 rounded hover:bg-white/10 disabled:opacity-30"
                    >
                        <ChevronRight size={14} />
                    </button>

                </div>

            </div>
        </div>
    );
};

export default StockIn;