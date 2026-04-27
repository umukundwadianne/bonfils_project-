import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, User, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';
import API from '../api/axios';

const Login = () => {
    const [isRecovering, setIsRecovering] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);
    const [formData, setFormData] = useState({ username: '', password: '', newPassword: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isRecovering) {
                await API.put('/users/recover', {
                    username: formData.username,
                    newPassword: formData.newPassword
                });
                toast.success('Password updated! Please login.');
                setIsRecovering(false);
            } else if (isRegistering) {
                const { data } = await API.post('/users/register', {
                    username: formData.username,
                    password: formData.password
                });
                localStorage.setItem('user', JSON.stringify(data));
                toast.success('Registration successful!');
                navigate('/dashboard');
            } else {
                const { data } = await API.post('/users/login', formData);
                localStorage.setItem('user', JSON.stringify(data));
                toast.success('Welcome back, ' + data.username);
                navigate('/dashboard');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Action failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
            
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card max-w-md w-full p-10 relative overflow-hidden"
            >

                {/* ❌ Removed top border line */}

                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-white mb-2">
                        {isRecovering ? 'Reset Password' : isRegistering ? 'Create Account' : 'Account Login'}
                    </h2>
                    <p className="text-slate-400">SmartPark SIMS Portal</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Username */}
                    <div>
                        <label className="text-sm text-slate-400">Username</label>
                        <div className="relative mt-1">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                                type="text"
                                required
                                className="input-field pl-12"
                                placeholder="Enter username"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    {!isRecovering ? (
                        <div>
                            <label className="text-sm text-slate-400">Password</label>
                            <div className="relative mt-1">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="password"
                                    required
                                    className="input-field pl-12"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>
                    ) : (
                        <div>
                            <label className="text-sm text-slate-400">New Password</label>
                            <div className="relative mt-1">
                                <RefreshCw className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="password"
                                    required
                                    className="input-field pl-12"
                                    placeholder="Enter new password"
                                    value={formData.newPassword}
                                    onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-4 text-lg mt-4"
                    >
                        {loading
                            ? 'Processing...'
                            : isRecovering
                                ? 'Update'
                                : isRegistering
                                    ? 'Register'
                                    : 'Login'}
                    </button>

                    {/* Links */}
                    <div className="flex flex-col gap-2 mt-4 text-center">

                        <button
                            type="button"
                            onClick={() => {
                                setIsRegistering(!isRegistering);
                                setIsRecovering(false);
                            }}
                            className="text-slate-400 hover:text-white text-sm"
                        >
                            {isRegistering ? 'Already have an account? Login' : 'Need an account? Register'}
                        </button>

                        {!isRegistering && (
                            <button
                                type="button"
                                onClick={() => setIsRecovering(!isRecovering)}
                                className="text-slate-500 hover:text-slate-300 text-sm"
                            >
                                {isRecovering ? 'Back to Login' : 'Forgot Password?'}
                            </button>
                        )}

                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;