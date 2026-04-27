import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    PackagePlus,
    Tag,
    Plus,
    X,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { toast } from 'react-toastify';
import API from '../api/axios';

const SparePart = () => {

    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [parts, setParts] = useState([]);

    // ================= PAGINATION =================
    const [page, setPage] = useState(1);
    const itemsPerPage = 5;

    const totalPages = Math.ceil(parts.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const paginatedParts = parts.slice(startIndex, startIndex + itemsPerPage);

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        quantity: '',
        unitPrice: ''
    });

    const categories = [
        'Engine (Moteur)',
        'Maintenance',
        'Electrical (Electricité)',
        'Brakes (Freinage)',
        'Transmission',
        'Suspension'
    ];

    // FETCH DATA
    useEffect(() => {
        fetchParts();
    }, []);

    const fetchParts = async () => {
        try {
            const res = await API.get('/spare-parts');
            setParts(res.data);
        } catch (error) {
            toast.error('Failed to load spare parts');
        }
    };

    // SUBMIT FORM
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await API.post('/spare-parts', formData);
            toast.success('Spare part added successfully');

            setFormData({
                name: '',
                category: '',
                quantity: '',
                unitPrice: ''
            });

            setShowForm(false);
            fetchParts();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add part');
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
                        Spare Parts Inventory
                    </h2>
                    <p className="text-slate-400 text-sm">
                        Manage all spare parts in your system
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
                    className="glass-card p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
                >

                    <div className="md:col-span-2">
                        <label className="label-text">Spare Part Name</label>
                        <div className="relative">
                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                            <input
                                className="input-field pl-10"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label-text">Category</label>
                        <select
                            className="input-field"
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({ ...formData, category: e.target.value })
                            }
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="label-text">Quantity</label>
                        <input
                            type="number"
                            className="input-field"
                            value={formData.quantity}
                            onChange={(e) =>
                                setFormData({ ...formData, quantity: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="label-text">Unit Price (RWF)</label>
                        <input
                            type="number"
                            className="input-field"
                            value={formData.unitPrice}
                            onChange={(e) =>
                                setFormData({ ...formData, unitPrice: e.target.value })
                            }
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary md:col-span-2 py-3"
                    >
                        {loading ? 'Saving...' : 'Save Spare Part'}
                    </button>

                </motion.form>
            )}

            {/* TABLE */}
            <div className="glass-card overflow-hidden">

                <table className="w-full text-left">

                    <thead className="text-slate-400 text-xs uppercase bg-slate-900">
                        <tr>
                            <th className="p-4">Name</th>
                            <th>Category</th>
                            <th>Qty</th>
                            <th>Price</th>
                        </tr>
                    </thead>

                    <tbody>
                        {paginatedParts.map((p, i) => (
                            <tr
                                key={i}
                                className="border-t border-white/5 hover:bg-white/5"
                            >
                                <td className="p-4 text-white">{p.name}</td>
                                <td className="text-slate-400">{p.category}</td>
                                <td className="text-primary-400 font-bold">{p.quantity}</td>
                                <td className="text-emerald-400 font-bold">
                                    {p.unitPrice?.toLocaleString()} RWF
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

export default SparePart;