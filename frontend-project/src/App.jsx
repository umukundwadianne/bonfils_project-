import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SparePart from './pages/SparePart';
import StockIn from './pages/StockIn';
import StockOut from './pages/StockOut';
import Reports from './pages/Reports';
import NotFound from './pages/NotFound';

import ProtectedRoute from './routes/ProtectedRoute';
import PublicRoute from './routes/PublicRoute';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-slate-950 flex">
                
                <Sidebar />

                <div className="flex-grow flex flex-col lg:ml-64 pt-16 lg:pt-0 transition-all duration-300">
                    
                    <Navbar />

                    <main className="flex-grow">
                        <Routes>

                            {/* PUBLIC ROUTE (LOGIN ONLY) */}
                            <Route 
                                path="/" 
                                element={
                                    <PublicRoute>
                                        <Login />
                                    </PublicRoute>
                                } 
                            />

                            {/* PROTECTED ROUTES */}
                            <Route 
                                path="/dashboard" 
                                element={
                                    <ProtectedRoute>
                                        <Dashboard />
                                    </ProtectedRoute>
                                } 
                            />

                            <Route 
                                path="/spare-parts" 
                                element={
                                    <ProtectedRoute>
                                        <SparePart />
                                    </ProtectedRoute>
                                } 
                            />

                            <Route 
                                path="/stock-in" 
                                element={
                                    <ProtectedRoute>
                                        <StockIn />
                                    </ProtectedRoute>
                                } 
                            />

                            <Route 
                                path="/stock-out" 
                                element={
                                    <ProtectedRoute>
                                        <StockOut />
                                    </ProtectedRoute>
                                } 
                            />

                            <Route 
                                path="/reports" 
                                element={
                                    <ProtectedRoute>
                                        <Reports />
                                    </ProtectedRoute>
                                } 
                            />

                            {/* 404 */}
                            <Route path="*" element={<NotFound />} />

                        </Routes>
                    </main>

                    <Footer />
                </div>

                <ToastContainer 
                    position="bottom-right"
                    theme="dark"
                    toastClassName="glass-card !bg-slate-900 border border-slate-800"
                />

            </div>
        </Router>
    );
}

export default App;