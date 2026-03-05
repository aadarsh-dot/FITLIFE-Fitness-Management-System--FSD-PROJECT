import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Dumbbell, Menu, X, User, LogOut, LayoutDashboard, Utensils, Activity, Video, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = user?.role === 'admin'
        ? [
            { label: 'Admin Dashboard', path: '/admin', icon: LayoutDashboard }
        ]
        : [
            { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
            { label: 'Workouts', path: '/workouts', icon: Dumbbell },
            { label: 'Diet Plans', path: '/diet', icon: Utensils },
            { label: 'Fitness Log', path: '/progress', icon: Activity },
            { label: 'My Progress', path: '/my-progress', icon: TrendingUp },
            { label: 'Tutorials', path: '/tutorials', icon: Video },
        ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backgroundColor: '#fff',
            borderBottom: '1px solid #d4e6cf',
            height: '80px',
            display: 'flex',
            alignItems: 'center'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                {/* Logo */}
                <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} style={{ display: 'flex', alignItems: 'center', color: 'var(--primary)' }}>
                    <Dumbbell size={32} />
                    <span style={{ fontSize: '24px', fontWeight: '800', marginLeft: '8px' }}>FitLife</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden-mobile" style={{ display: 'flex', gap: '32px' }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                fontWeight: '600',
                                color: isActive(item.path) ? 'var(--primary)' : 'var(--text-secondary)',
                                borderBottom: isActive(item.path) ? '2px solid var(--primary)' : '2px solid transparent',
                                padding: '28px 0',
                                transition: 'color 0.2s'
                            }}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* User Menu / Mobile Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontWeight: '600' }}>{user?.name}</span>
                        <button
                            onClick={logout}
                            className="btn-outline"
                            style={{ padding: '8px', borderRadius: '50%', border: '1px solid var(--border-light)' }}
                        >
                            <LogOut size={18} />
                        </button>
                    </div>

                    <button
                        className="hidden-desktop"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        style={{ padding: '8px' }}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div style={{
                    position: 'absolute',
                    top: '80px',
                    left: 0,
                    right: 0,
                    backgroundColor: '#fff',
                    borderBottom: '1px solid var(--border-light)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                fontSize: '18px',
                                fontWeight: '600',
                                color: isActive(item.path) ? 'var(--primary)' : 'var(--text-primary)',
                                padding: '12px 0'
                            }}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </Link>
                    ))}
                    <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '8px 0' }}></div>
                    <button
                        onClick={() => { logout(); setIsMenuOpen(false); }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            fontSize: '18px',
                            fontWeight: '600',
                            color: 'var(--text-secondary)',
                            padding: '12px 0'
                        }}
                    >
                        <LogOut size={20} />
                        Log Out
                    </button>
                </div>
            )}

            <style>{`
        @media (min-width: 901px) {
          .hidden-desktop { display: none !important; }
        }
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
