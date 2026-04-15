import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, FileText, Layout } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="bg-glass backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 active:scale-95 transition-transform group no-underline">
                    <div className="bg-rose-600 p-2.5 rounded-xl shadow-lg shadow-rose-600/30 group-hover:bg-rose-500 transition-all">
                        <FileText className="text-white" size={24} />
                    </div>
                    <span className="text-2xl font-black tracking-tight text-white flex gap-1 items-center">
                        AI <span className="text-rose-400 italic">RESUME</span>
                    </span>
                </Link>

                <div className="flex items-center gap-6">
                    {user ? (
                        <>
                            <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/10 hover:bg-white/15 transition-colors rounded-full border border-white/20 group no-underline">
                                <User size={18} className="text-rose-400 group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-bold text-white tracking-wide">{user.username}</span>
                            </div>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-all font-semibold text-sm group"
                            >
                                <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
                                <span className="hidden sm:inline">Sign Out</span>
                            </button>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-zinc-300 hover:text-white transition-colors font-medium">
                                Sign In
                            </Link>
                            <Link
                                to="/signup"
                                className="bg-pink-600 hover:bg-pink-500 text-white px-5 py-2 rounded-full font-bold transition-all shadow-lg shadow-pink-600/20 hover:shadow-pink-600/40 active:scale-95 text-sm"
                            >
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
