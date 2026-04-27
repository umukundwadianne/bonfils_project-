import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6 bg-slate-950">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card max-w-xl w-full p-12 text-center relative overflow-hidden"
            >
                {/* Decorative Background Element */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl" />
                
                <div className="flex justify-center mb-8">
                    <div className="p-5 bg-red-500/10 rounded-full">
                        <ShieldAlert className="w-16 h-16 text-red-500" />
                    </div>
                </div>

                <h1 className="text-8xl font-black text-white mb-4">404</h1>
                <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
                <p className="text-slate-400 text-lg mb-10">
                    The portal you are looking for doesn't exist or has been moved to another location.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/dashboard" className="btn-primary w-full sm:w-auto px-8">
                        <Home className="w-5 h-5" /> Go to Dashboard
                    </Link>
                    <button 
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2 text-slate-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" /> Go Back
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFound;
