import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import '../assets/styles/Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    {/* <div className="logo-icon">
                        <div className="logo-circle"></div>
                        <div className="logo-spark"></div>
                    </div> */}
                    <div className="logo-text">
                        <span className="logo-aspira gradient-text">Aspira</span>
                        <span className="logo-separator">×</span>
                        <span className="logo-tiet">TIET</span>
                    </div>
                </Link>

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="theme-toggle"
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                {/* Desktop Navigation */}
                <div className="navbar-links">
                    <Link to="/admin-login" className="btn btn-ghost nav-btn">
                        Admin Login
                    </Link>
                    <Link to="/login" className="btn btn-secondary nav-btn">
                        Student Login
                    </Link>
                    <Link to="/register" className="btn btn-primary nav-btn">
                        Student Registration
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-menu-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="mobile-menu">
                        <Link
                            to="/admin-login"
                            className="btn btn-ghost mobile-nav-btn"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Admin Login
                        </Link>
                        <Link
                            to="/login"
                            className="btn btn-secondary mobile-nav-btn"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Student Login
                        </Link>
                        <Link
                            to="/register"
                            className="btn btn-primary mobile-nav-btn"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Student Registration
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
