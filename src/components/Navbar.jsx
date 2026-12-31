import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { logout } from '../services/authService';
import { useNavigate, Link, useLocation } from 'react-router-dom';

/**
 * Extracts uppercase 2-letter initials from the user's name or email:
 * first letter of first name + first letter of last name (e.g. "Shanuka Himsara" -> "SH"),
 * or first + last letter for single-word names.
 */
const getUserInitials = (user) => {
    if (!user) return 'U';
    const rawName = (user.name || user.displayName || '').trim();
    const fallback = user.email ? user.email.split('@')[0].trim() : '';
    const source = rawName || fallback;
    if (!source) return 'U';

    const parts = source.split(/[\s._-]+/).filter(Boolean);
    if (parts.length >= 2) {
        return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    const word = parts[0];
    if (word.length >= 2) {
        return `${word[0]}${word[word.length - 1]}`.toUpperCase();
    }
    return word[0].toUpperCase();
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        await logout();
        window.location.href = '/';
    };

    const links = [
        { name: 'Home', id: 'home' },
        { name: 'Book Now', id: 'booking' },
        { name: 'Memberships', id: 'memberships' },
        { name: 'Services', id: 'services' },
        { name: 'Stringing', id: 'stringing' },
        { name: 'Events', id: 'events' },
        { name: 'Contact', id: 'contact' },
    ];

    const handleNavClick = (id) => {
        if (location.pathname === '/') {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            navigate('/', { state: { targetId: id } });
        }
        setIsOpen(false);
    };

    const userInitials = getUserInitials(currentUser);
    const userDisplayTitle = currentUser?.name || currentUser?.displayName || currentUser?.email || 'Profile';

    return (
        <nav className={`modern-navbar ${scrolled ? 'modern-navbar--scrolled' : ''}`}>
            <div className="container navbar-container">
                {/* Brand */}
                <Link
                    to="/"
                    onClick={() => {
                        window.scrollTo(0, 0);
                        setIsOpen(false);
                    }}
                    className="navbar-brand"
                >
                    <motion.div
                        animate={{ rotateY: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        className="navbar-logo-circle"
                    >
                        <img src="/logo.jpg" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </motion.div>
                    <div className="navbar-brand-text">
                        <span className="navbar-brand-title">C &amp; S</span>
                        <span className="brand-subtitle">Badminton Complex (PVT) Ltd</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu">
                    <div className="desktop-links">
                        {links.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.id)}
                                className="nav-link"
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    {/* Desktop Auth Section */}
                    {currentUser ? (
                        <div className="navbar-auth-group">
                            <Link
                                to="/profile"
                                title={userDisplayTitle}
                                aria-label={`Profile: ${userDisplayTitle}`}
                                className="user-initials-badge"
                            >
                                {userInitials}
                            </Link>
                            {currentUser.role === 'admin' && (
                                <Link to="/admin" className="navbar-admin-link">
                                    Dashboard
                                </Link>
                            )}
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="navbar-logout-btn"
                                title="Logout"
                                aria-label="Logout"
                            >
                                <LogOut size={17} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn-gradient navbar-login-btn">
                            Login
                        </Link>
                    )}
                </div>

                {/* Mobile & Tablet Controls */}
                <div className="mobile-controls">
                    {currentUser && (
                        <Link
                            to="/profile"
                            title={userDisplayTitle}
                            aria-label={`Profile: ${userDisplayTitle}`}
                            className="user-initials-badge user-initials-badge--sm"
                            onClick={() => setIsOpen(false)}
                        >
                            {userInitials}
                        </Link>
                    )}
                    <button
                        type="button"
                        className="mobile-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile / Tablet Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mobile-drawer"
                    >
                        <div className="container" style={{ display: 'flex', flexDirection: 'column', padding: '0.75rem 1.25rem 1.25rem' }}>
                            {links.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => handleNavClick(link.id)}
                                    className="mobile-drawer-link"
                                >
                                    {link.name}
                                </button>
                            ))}
                            {currentUser ? (
                                <>
                                    <Link
                                        to="/profile"
                                        onClick={() => setIsOpen(false)}
                                        className="mobile-drawer-link"
                                        style={{ color: 'var(--brand-teal)', display: 'flex', alignItems: 'center', gap: '10px' }}
                                    >
                                        <span className="user-initials-badge user-initials-badge--sm">{userInitials}</span>
                                        <span>{userDisplayTitle}</span>
                                    </Link>
                                    {currentUser.role === 'admin' && (
                                        <Link
                                            to="/admin"
                                            onClick={() => setIsOpen(false)}
                                            className="mobile-drawer-link"
                                            style={{ color: 'var(--brand-pink)' }}
                                        >
                                            Admin Dashboard
                                        </Link>
                                    )}
                                    <button
                                        onClick={() => {
                                            handleLogout();
                                            setIsOpen(false);
                                        }}
                                        className="mobile-drawer-link"
                                        style={{ color: 'var(--text-gray)', borderBottom: 'none' }}
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="mobile-drawer-link"
                                    style={{ color: 'var(--brand-yellow)', fontWeight: '700', borderBottom: 'none' }}
                                >
                                    Login / Register
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                .modern-navbar {
                    position: sticky;
                    top: 0;
                    z-index: 2000;
                    width: 100%;
                    margin: 0 auto;
                    background-color: transparent;
                    border: 1px solid transparent;
                    border-radius: 0;
                    padding: 0.9rem 0;
                    transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
                }

                .modern-navbar--scrolled {
                    top: 10px;
                    width: calc(100% - 32px);
                    max-width: 1320px;
                    background-color: rgba(8, 12, 18, 0.78);
                    backdrop-filter: blur(24px) saturate(150%);
                    -webkit-backdrop-filter: blur(24px) saturate(150%);
                    border: 1px solid rgba(255, 255, 255, 0.14);
                    box-shadow: 0 14px 38px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.1);
                    border-radius: 999px;
                    padding: 0.55rem 1.25rem;
                }

                .navbar-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                    max-width: 1440px !important;
                    width: 100%;
                }

                .modern-navbar--scrolled .navbar-container {
                    padding: 0 !important;
                }

                .navbar-brand {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    text-decoration: none;
                    font-family: var(--font-display);
                    font-weight: 800;
                    color: var(--brand-yellow);
                    white-space: nowrap;
                    flex-shrink: 0;
                }

                .navbar-logo-circle {
                    width: 38px;
                    height: 38px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 2px solid white;
                    background-color: white;
                    flex-shrink: 0;
                }

                .navbar-brand-text {
                    display: flex;
                    flex-direction: column;
                    line-height: 1.15;
                }

                .navbar-brand-title {
                    font-size: 1.15rem;
                }

                .brand-subtitle {
                    font-size: 0.76rem;
                    color: rgba(255, 255, 255, 0.8);
                    font-weight: 600;
                }

                .desktop-menu {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 0.75rem;
                    min-width: 0;
                }

                .desktop-links {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                }

                .nav-link {
                    font-weight: 600;
                    font-size: 0.9rem;
                    color: white;
                    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
                    letter-spacing: 0.3px;
                    white-space: nowrap;
                    background: none;
                    border: none;
                    cursor: pointer;
                    font-family: inherit;
                    padding: 6px 11px;
                    border-radius: 999px;
                    transition: color 0.25s ease, background-color 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
                }

                .nav-link:hover {
                    color: var(--primary-green);
                    background-color: rgba(120, 220, 202, 0.12);
                    transform: scale(1.04);
                }

                .navbar-auth-group {
                    display: flex;
                    align-items: center;
                    gap: 0.6rem;
                    padding-left: 0.65rem;
                    border-left: 1px solid rgba(255, 255, 255, 0.12);
                    flex-shrink: 0;
                }

                .user-initials-badge {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    background: linear-gradient(135deg, rgba(120, 220, 202, 0.22), rgba(251, 202, 63, 0.18));
                    border: 1.5px solid var(--brand-teal);
                    color: var(--brand-teal);
                    font-family: var(--font-display);
                    font-weight: 800;
                    font-size: 0.8rem;
                    letter-spacing: 0.04em;
                    text-decoration: none;
                    flex-shrink: 0;
                    box-shadow: 0 0 14px rgba(120, 220, 202, 0.22);
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                }

                .user-initials-badge:hover {
                    transform: scale(1.08);
                    box-shadow: 0 0 20px rgba(120, 220, 202, 0.45);
                }

                .user-initials-badge--sm {
                    width: 32px;
                    height: 32px;
                    font-size: 0.72rem;
                }

                .navbar-admin-link {
                    font-size: 0.82rem;
                    color: var(--brand-pink);
                    font-weight: 700;
                    white-space: nowrap;
                    text-decoration: none;
                }

                .navbar-logout-btn {
                    width: 34px;
                    height: 34px;
                    border-radius: 50%;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(255, 255, 255, 0.06);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    color: var(--text-gray);
                    cursor: pointer;
                    flex-shrink: 0;
                    transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
                }

                .navbar-logout-btn:hover {
                    color: #ffffff;
                    border-color: rgba(233, 78, 143, 0.55);
                    background: rgba(233, 78, 143, 0.16);
                }

                .navbar-login-btn {
                    padding: 0.5rem 1.35rem;
                    border-radius: 999px;
                    font-size: 0.88rem;
                    font-weight: 700;
                    text-decoration: none;
                    white-space: nowrap;
                    flex-shrink: 0;
                }

                .mobile-controls {
                    display: none;
                    align-items: center;
                    gap: 0.65rem;
                    flex-shrink: 0;
                }

                .mobile-toggle {
                    color: white;
                    background: rgba(255, 255, 255, 0.06);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    border-radius: 10px;
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .mobile-drawer {
                    overflow: hidden;
                    background: rgba(8, 12, 18, 0.92);
                    backdrop-filter: blur(22px);
                    -webkit-backdrop-filter: blur(22px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .mobile-drawer-link {
                    padding: 0.95rem 0;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
                    text-decoration: none;
                    color: white;
                    background: none;
                    text-align: left;
                    font-size: 0.98rem;
                    font-weight: 500;
                    width: 100%;
                }

                @media (max-width: 1220px) {
                    .brand-subtitle {
                        display: none;
                    }
                    .nav-link {
                        font-size: 0.86rem;
                        padding: 6px 9px;
                    }
                }

                @media (max-width: 1024px) {
                    .desktop-menu {
                        display: none !important;
                    }
                    .mobile-controls {
                        display: flex !important;
                    }
                    .modern-navbar--scrolled {
                        top: 0;
                        width: 100%;
                        max-width: 100%;
                        border-radius: 0;
                        border-left: none;
                        border-right: none;
                        padding: 0.65rem 0;
                    }
                    .modern-navbar--scrolled .navbar-container {
                        padding: 0 20px !important;
                    }
                }

                @media (max-width: 480px) {
                    .navbar-logo-circle {
                        width: 34px;
                        height: 34px;
                    }
                    .navbar-brand-title {
                        font-size: 1.05rem;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
