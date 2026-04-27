import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    LayoutDashboard, 
    Package, 
    Download, 
    ArrowRightLeft, 
    FileText,
    Menu,
    X,
    Layers
} from 'lucide-react';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    if (!user) return null;

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Spare Parts', path: '/spare-parts', icon: Package },
        { name: 'Stock-In', path: '/stock-in', icon: Download },
        { name: 'Stock-Out', path: '/stock-out', icon: ArrowRightLeft },
        { name: 'Reports', path: '/reports', icon: FileText },
    ];

    const sidebarContent = (
        <div className="h-full flex flex-col bg-slate-950 border-r border-slate-800">

            {/* 🔥 NEW LOGO */}
            <div className="p-8">
                <Link to="/dashboard" className="flex items-center gap-3 group">
                    <div className="p-3 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                        <Layers className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-extrabold text-white tracking-tight">
                        Smart<span className="text-indigo-400">Stock</span>
                    </span>
                </Link>
            </div>

            {/* NAVIGATION */}
            <nav className="flex-1 px-4 space-y-2 mt-4">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;

                    return (
                        <Link 
                            key={item.name} 
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                                isActive 
                                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' 
                                : 'text-slate-400 hover:text-white hover:bg-slate-900'
                            }`}
                        >
                            <item.icon 
                                className={`w-5 h-5 transition ${
                                    isActive 
                                    ? 'text-indigo-400' 
                                    : 'text-slate-500 group-hover:text-indigo-400'
                                }`} 
                            />
                            <span className="font-medium tracking-wide">
                                {item.name}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            {/* USER PROFILE (NO LOGOUT) */}
            <div className="p-6 border-t border-slate-900 bg-slate-950/50">
                <div className="flex items-center gap-4 px-2">
                    
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                        {user.username?.charAt(0)}
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                            {user.username}
                        </p>
                        <p className="text-xs text-slate-400">
                            Stock Manager
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop */}
            <aside className="fixed left-0 top-0 h-screen w-64 hidden lg:block z-50 no-print">
                {sidebarContent}
            </aside>

            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 z-50 no-print">
                <Link to="/dashboard" className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-indigo-400" />
                    <span className="text-lg font-bold text-white tracking-tight">
                        SmartStock
                    </span>
                </Link>

                <button 
                    onClick={() => setIsOpen(true)} 
                    className="p-2 text-slate-400 hover:text-white"
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[60] lg:hidden">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.aside 
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute left-0 top-0 h-full w-72"
                        >
                            {sidebarContent}
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Sidebar;