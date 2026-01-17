import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, CheckSquare, BarChart2, User, Book, Menu, X, Users } from 'lucide-react';

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => {
        return location.pathname === path
            ? 'bg-purple-700 text-white shadow-md'
            : 'text-purple-100 hover:bg-purple-800 hover:text-white';
    };

    const NavItem = ({ to, icon: Icon, label }) => (
        <Link
            to={to}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive(to)}`}
        >
            <Icon className={`mr-3 h-5 w-5 ${isActive(to) ? 'text-white' : 'text-purple-300 group-hover:text-white'}`} />
            {label}
        </Link>
    );

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar for Desktop */}
            <div className="hidden md:flex md:w-64 md:flex-col fixed h-full z-10">
                <div className="flex flex-col flex-grow pt-5 bg-indigo-900 overflow-y-auto">
                    <div className="flex items-center flex-shrink-0 px-4 mb-8">
                        <div className="h-8 w-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-lg mr-3"></div>
                        <h1 className="text-white text-xl font-bold tracking-wider"> <span className="text-purple-400">AK Nexus</span></h1>
                    </div>
                    <div className="flex-grow flex flex-col px-4 space-y-2">

                        <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />

                        {user?.role === 'teacher' && (
                            <>
                                <NavItem to="/attendance/bulk" icon={Users} label="Class Attendance" />
                                <NavItem to="/attendance/mark" icon={CheckSquare} label="Single Entry" />
                                <NavItem to="/subjects" icon={Book} label="Manage Subjects" />
                                <NavItem to="/attendance/reports" icon={BarChart2} label="Analytics" />
                            </>
                        )}

                    </div>
                    <div className="p-4 border-t border-indigo-800">
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold">
                                {user?.name.charAt(0)}
                            </div>
                            <div className="ml-3 cursor-pointer" onClick={() => navigate('/profile')}>
                                <p className="text-sm font-medium text-white hover:text-purple-200 transition">{user?.name}</p>
                                <p className="text-xs text-purple-300 capitalize">{user?.role}</p>
                            </div>
                            <button onClick={handleLogout} className="ml-auto text-purple-300 hover:text-white">
                                <LogOut size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col md:pl-64 transition-all duration-300">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between bg-indigo-900 p-4 shadow-md">
                    <span className="text-white font-bold text-lg">EduTrack Pro</span>
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-indigo-900 absolute top-16 left-0 w-full z-20 p-4 space-y-2 shadow-xl">
                        <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                        {user?.role === 'teacher' && (
                            <>
                                <NavItem to="/attendance/mark" icon={CheckSquare} label="Mark Attendance" />
                                <NavItem to="/subjects" icon={Book} label="Manage Subjects" />
                                <NavItem to="/attendance/reports" icon={BarChart2} label="Analytics" />
                            </>
                        )}
                        <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-300 hover:bg-red-900 rounded-xl">
                            <LogOut className="mr-3 h-5 w-5" /> Logout
                        </button>
                    </div>
                )}

                <main className="flex-1 p-8 overflow-y-auto">
                    {children}

                    <footer className="mt-12 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
                        <p>© {new Date().getFullYear()} AK Nexus. Built for Campus Excellence.</p>
                        <p className="mt-1 text-xs text-gray-400">Version 2.4.0 (Enterprise Edition)</p>
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default Layout;
