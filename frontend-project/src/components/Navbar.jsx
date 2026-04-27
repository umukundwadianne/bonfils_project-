import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';

const Navbar = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const location = useLocation();
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const getTitle = () => {
        const path = location.pathname;
        if (path === '/dashboard') return 'System Dashboard';
        if (path === '/spare-parts') return 'Spare Parts Inventory';
        if (path === '/stock-in') return 'Inward Stock Log';
        if (path === '/stock-out') return 'Outward Transaction Ledger';
        if (path === '/reports') return 'Operational Analytics';
        return 'Management Portal';
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    if (!user) return null;

    return (
        <nav className="h-20 flex items-center px-8 border-b border-white/5 bg-slate-950/20 backdrop-blur-sm sticky top-0 z-40 hidden lg:flex no-print">
            
            {/* LEFT */}
            <div className="flex items-center gap-4">
                
                <h1 className="text-lg font-bold text-white tracking-tight">
                    {getTitle()}
                </h1>
            </div>

            {/* RIGHT */}
            <div className="ml-auto flex items-center gap-6 relative">

                {/* SERVER STATUS */}
              
                {/* USER ICON */}
                <div className="relative">
                    <button
                        onClick={() => setOpen(!open)}
                        className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg hover:bg-slate-700 transition"
                    >
                        <User size={18} />
                        <span className="text-sm">{user.username}</span>
                    </button>

                    {/* DROPDOWN */}
                    {open && (
                        <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-lg p-3">
                            
                            <p className="text-sm text-white font-semibold mb-2">
                                {user.username}
                            </p>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 w-full text-left text-red-400 hover:bg-slate-800 px-2 py-2 rounded-lg"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>

                        </div>
                    )}
                </div>

            </div>
        </nav>
    );
};

export default Navbar;