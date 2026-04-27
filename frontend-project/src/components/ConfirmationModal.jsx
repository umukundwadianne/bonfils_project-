import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="glass-card max-w-md w-full p-6 space-y-4"
                >
                    <div className="flex items-center gap-3 text-red-500">
                        <AlertCircle className="w-6 h-6" />
                        <h3 className="text-xl font-bold">{title}</h3>
                    </div>
                    <p className="text-slate-400">{message}</p>
                    <div className="flex gap-3 justify-end pt-2">
                        <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">Cancel</button>
                        <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 transition-colors">Delete</button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ConfirmationModal;
