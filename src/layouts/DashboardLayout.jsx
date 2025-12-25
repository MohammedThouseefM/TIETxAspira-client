import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    LayoutDashboard,
    BookOpen,
    FolderKanban,
    Clock,
    Users,
    Award,
    Target,
    Bell,
    User,
    LogOut,
    Menu,
    X
} from 'lucide-react';
import { useState } from 'react';
import '../assets/styles/DashboardLayout.css';

const DashboardLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/dashboard/courses', icon: BookOpen, label: 'My Courses' },
        { path: '/dashboard/projects', icon: FolderKanban, label: 'My Projects' },
        { path: '/dashboard/timesheets', icon: Clock, label: 'My Timesheets' },
        { path: '/dashboard/interviews', icon: Users, label: 'My Interviews' },
        { path: '/dashboard/achievements', icon: Award, label: 'Achievements' },
        { path: '/dashboard/goals', icon: Target, label: 'Daily Goals' },
        { path: '/dashboard/announcements', icon: Bell, label: 'Announcements' },
        { path: '/dashboard/profile', icon: User, label: 'My Profile' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => {
        if (path === '/dashboard') {
            return location.pathname === path;
        }
        return location.pathname.startsWith(path);
    };

    return (
        <div className="dashboard-layout">
            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <div className="logo-icon-small">
                            <div className="logo-circle"></div>
                            <div className="logo-spark"></div>
                        </div>
                        <div className="logo-text-small">
                            <span className="gradient-text">Aspira</span>
                            <span className="logo-separator">×</span>
                            <span>TIET</span>
                        </div>
                    </div>

                    <button
                        className="sidebar-close"
                        onClick={() => setIsSidebarOpen(false)}
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`nav-item ${isActive(item.path) ? 'nav-item-active' : ''}`}
                                onClick={() => setIsSidebarOpen(false)}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="user-avatar">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="user-details">
                            <div className="user-name">{user?.name || 'User'}</div>
                            <div className="user-role">{user?.role || 'Student'}</div>
                        </div>
                    </div>

                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="dashboard-main">
                {/* Top Bar */}
                <header className="dashboard-header">
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    <div className="header-title">
                        {navItems.find(item => isActive(item.path))?.label || 'Dashboard'}
                    </div>

                    <div className="header-actions">
                        <button className="icon-btn">
                            <Bell size={20} />
                            <span className="notification-badge">3</span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="dashboard-content">
                    <Outlet />
                </main>
            </div>

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};

export default DashboardLayout;
