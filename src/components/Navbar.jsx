import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { LogOut, Book, LayoutDashboard, User, Menu, X } from 'lucide-react';
import Button from '@/components/ui/Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Catalog', path: '/catalog', icon: Book },
    ];

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-surface-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo & Desktop Nav */}
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-heading font-bold text-primary-600 tracking-tight">ILMS</span>
                        </div>
                        <div className="hidden sm:ml-8 sm:flex sm:space-x-1">
                            {navLinks.map((link) => {
                                const Icon = link.icon;
                                const active = isActive(link.path);
                                return (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`
                                            inline-flex items-center px-4 pt-1 border-b-2 text-sm font-medium transition-colors duration-200
                                            ${active
                                                ? 'border-primary-500 text-primary-700'
                                                : 'border-transparent text-surface-500 hover:text-surface-900 hover:border-surface-300'
                                            }
                                        `}
                                    >
                                        <Icon className={`w-4 h-4 mr-2 ${active ? 'text-primary-500' : 'text-surface-400'}`} />
                                        {link.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* User Menu */}
                    <div className="hidden sm:flex sm:items-center sm:ml-6">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center text-sm text-surface-700">
                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold mr-3">
                                    {user?.username?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <span className="font-medium">{user?.username || 'User'}</span>
                            </div>
                            <div className="h-4 w-px bg-surface-200 mx-2" />
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={logout}
                                className="text-surface-500 hover:text-red-600 hover:bg-red-50"
                            >
                                <LogOut className="w-4 h-4 mr-2" />
                                Logout
                            </Button>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center sm:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-surface-400 hover:text-surface-500 hover:bg-surface-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
                        >
                            {isMobileMenuOpen ? (
                                <X className="block h-6 w-6" />
                            ) : (
                                <Menu className="block h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="sm:hidden bg-white border-t border-surface-200">
                    <div className="pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const active = isActive(link.path);
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`
                                        flex items-center px-3 py-2 text-base font-medium border-l-4
                                        ${active
                                            ? 'bg-primary-50 border-primary-500 text-primary-700'
                                            : 'border-transparent text-surface-600 hover:bg-surface-50 hover:border-surface-300 hover:text-surface-800'
                                        }
                                    `}
                                >
                                    <Icon className="w-5 h-5 mr-3" />
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>
                    <div className="pt-4 pb-4 border-t border-surface-200">
                        <div className="flex items-center px-4">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-lg">
                                    {user?.username?.[0]?.toUpperCase() || 'U'}
                                </div>
                            </div>
                            <div className="ml-3">
                                <div className="text-base font-medium text-surface-800">{user?.username || 'User'}</div>
                                <div className="text-sm font-medium text-surface-500">{user?.email || 'user@example.com'}</div>
                            </div>
                        </div>
                        <div className="mt-3 space-y-1">
                            <button
                                onClick={() => {
                                    logout();
                                    setIsMobileMenuOpen(false);
                                }}
                                className="block w-full text-left px-4 py-2 text-base font-medium text-surface-500 hover:text-surface-800 hover:bg-surface-100"
                            >
                                Sign out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
