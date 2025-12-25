import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';

// Auth Pages
import Login from '../pages/Auth/Login';
import AdminLogin from '../pages/Auth/AdminLogin';
import StudentRegistration from '../pages/Auth/StudentRegistration';

// Landing Page
import LandingPage from '../pages/LandingPage';

// Dashboard Pages
import Dashboard from '../pages/Dashboard';
import MyCourses from '../pages/MyCourses';
import MyProjects from '../pages/MyProjects';
import MyTimesheets from '../pages/MyTimesheets';
import MyInterviews from '../pages/MyInterviews';
import Achievements from '../pages/Achievements';
import DailyGoals from '../pages/DailyGoals';
import Announcements from '../pages/Announcements';
import MyProfile from '../pages/MyProfile';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/register" element={<StudentRegistration />} />

            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={
                <ProtectedRoute>
                    <DashboardLayout />
                </ProtectedRoute>
            }>
                <Route index element={<Dashboard />} />
                <Route path="courses" element={<MyCourses />} />
                <Route path="projects" element={<MyProjects />} />
                <Route path="timesheets" element={<MyTimesheets />} />
                <Route path="interviews" element={<MyInterviews />} />
                <Route path="achievements" element={<Achievements />} />
                <Route path="goals" element={<DailyGoals />} />
                <Route path="announcements" element={<Announcements />} />
                <Route path="profile" element={<MyProfile />} />
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default AppRoutes;
