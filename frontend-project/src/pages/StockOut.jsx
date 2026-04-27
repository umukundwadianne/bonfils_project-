import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Edit, Trash2, Plus, X } from 'lucide-react';
import { toast } from 'react-toastify';
import API from '../api/axios';
import ConfirmationModal from '../components/ConfirmationModal';
import Loader from '../components/Loader';

const StockOut = () => {
    const [spareParts, setSpareParts] = useState([]);
    const [stockOuts, setStockOuts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const [deleteModal, setDeleteModal] = useState({ open: false, id: null });

    const user = JSON.parse(localStorage.getItem('user'));

    const [formData, setFormData] = useState({
        sparePartId: '',
        stockOutQuantity: '',
        stockOutUnitPrice: '',
        stockOutDate: new Date().toISOString().split('T')[0],
        userId: user?._id || ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [partsRes, outsRes] = await Promise.all([
                API.get('/spare-parts'),
                API.get('/stockout')
            ]);
            setSpareParts(partsRes.data);
            setStockOuts(outsRes.data);
        } catch {
            toast.error('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setActionLoading(true);

        try {
            if (formData._id) {
                await API.put(`/stockout/${formData._id}`, formData);
                toast.success('Stock-out updated');
            } else {
                await API.post('/stockout', formData);
                toast.success('Stock-out recorded');
            }

            resetForm();
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        } finally {
            setActionLoading(false);
        }
    };

    const handleEdit = (record) => {
        setShowForm(true);
        setIsEdit(true);

        setFormData({
            _id: record._id,
            sparePartId: record.sparePart?._id,
            stockOutQuantity: record.stockOutQuantity,
            stockOutUnitPrice: record.stockOutUnitPrice,
            stockOutDate: new Date(record.stockOutDate).toISOString().split('T')[0],
            userId: user?._id
        });
    };

    const resetForm = () => {
        setFormData({
            sparePartId: '',
            stockOutQuantity: '',
            stockOutUnitPrice: '',
            stockOutDate: new Date().toISOString().split('T')[0],
            userId: user?._id || ''
        });
        setIsEdit(false);
        setShowForm(false);
    };

    const handleDelete = async () => {
        try {
            await API.delete(`/stockout/${deleteModal.id}`);
            toast.success('Deleted');
            setDeleteModal({ open: false, id: null });
            fetchData();
        } catch {
            toast.error('Failed to delete');
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="max-w-6xl mx-auto py-12 px-6 space-y-10">

            {/* HEADER + BUTTON */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Stock Out</h2>
                    <p className="text-slate-400 text-sm">
                        Manage outgoing inventory
                    </p>
                </div>

                <button
                    onClick={() => {
                        setShowForm(!showForm);
                        setIsEdit(false);
                    }}
                    className="btn-primary flex items-center gap-2"
                >
                    {showForm ? <X size={16} /> : <Plus size={16} />}
                    {showForm ? 'Close Form' : 'Add Stock Out'}
                </button>
            </div>

            {/* FORM (HIDDEN / SHOW ON CLICK) */}
            <AnimatePresence>
                {showForm && (
                    <motion.form
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        onSubmit={handleSubmit}
                        className="glass-card p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        <select
                            className="input-field"
                            value={formData.sparePartId}
                            onChange={(e) =>
                                setFormData({ ...formData, sparePartId: e.target.value })
                            }
                            required
                        >
                            <option value="">Select Spare Part</option>
                            {spareParts.map((p) => (
                                <option key={p._id} value={p._id}>
                                    {p.name}
                                </option>
                            ))}
                        </select>

                        <input
                            type="number"
                            className="input-field"
                            placeholder="Quantity"
                            value={formData.stockOutQuantity}
                            onChange={(e) =>
                                setFormData({ ...formData, stockOutQuantity: e.target.value })
                            }
                        />

                        <input
                            type="number"
                            className="input-field"
                            placeholder="Unit Price"
                            value={formData.stockOutUnitPrice}
                            onChange={(e) =>
                                setFormData({ ...formData, stockOutUnitPrice: e.target.value })
                            }
                        />

                        <input
                            type="date"
                            className="input-field"
                            value={formData.stockOutDate}
                            onChange={(e) =>
                                setFormData({ ...formData, stockOutDate: e.target.value })
                            }
                        />

                        <button
                            type="submit"
                            disabled={actionLoading}
                            className="btn-primary md:col-span-2"
                        >
                            {actionLoading
                                ? 'Saving...'
                                : isEdit
                                ? 'Update Stock Out'
                                : 'Save Stock Out'}
                        </button>
                    </motion.form>
                )}
            </AnimatePresence>

            {/* TABLE */}
            <div className="glass-card overflow-hidden">

                <table className="w-full text-left">

                    <thead className="text-slate-400 text-xs uppercase bg-slate-900">
                        <tr>
                            <th className="p-4">Part</th>
                            <th>Qty</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>User</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {stockOuts.map((o) => (
                            <tr key={o._id} className="border-t border-white/5 hover:bg-white/5">

                                <td className="p-4 text-white">{o.sparePart?.name}</td>

                                <td className="text-red-400">-{o.stockOutQuantity}</td>

                                <td className="text-slate-300">
                                    {o.stockOutTotalPrice}
                                </td>

                                <td className="text-slate-400">
                                    {new Date(o.stockOutDate).toLocaleDateString()}
                                </td>

                                <td className="text-slate-400">
                                    {o.user?.username}
                                </td>

                                <td className="flex justify-center gap-3 p-2">

                                    <button onClick={() => handleEdit(o)}>
                                        <Edit className="w-4 h-4 text-blue-400" />
                                    </button>

                                    <button
                                        onClick={() =>
                                            setDeleteModal({ open: true, id: o._id })
                                        }
                                    >
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                    </button>

                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

            {/* DELETE MODAL */}
            <ConfirmationModal
                isOpen={deleteModal.open}
                onClose={() => setDeleteModal({ open: false, id: null })}
                onConfirm={handleDelete}
                title="Delete Record"
                message="Are you sure?"
            />

        </div>
    );
};

export default StockOut;