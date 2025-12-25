import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, AlertCircle, Info, IdCard } from 'lucide-react';
import '../../assets/styles/LoginPage.css';

const StudentRegistration = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        enrollmentId: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.enrollmentId) {
            newErrors.enrollmentId = 'Enrollment ID is required';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        // UI only - show coming soon message
        alert('🚀 Registration feature coming soon!\n\nThis is a UI-only preview. Student registration will be available once the backend integration is complete.\n\nFor now, please use the Student Login with any credentials to explore the platform.');
    };

    return (
        <div className="login-page">
            <div className="login-background">
                <div className="login-gradient"></div>
                <div className="login-grid"></div>
            </div>

            <div className="login-container">
                {/* Logo */}
                <div className="login-logo">
                    <div className="logo-text">
                        <span className="gradient-text">Aspira</span>
                        <span className="logo-separator">×</span>
                        <span>TIET</span>
                    </div>
                </div>

                {/* Registration Card */}
                <div className="login-card card">
                    <div className="login-header">
                        <h1>Student Registration</h1>
                        <p>Create your account to get started</p>
                    </div>

                    {/* Info Banner */}
                    <div className="submit-error" style={{ background: 'rgba(59, 130, 246, 0.1)', borderColor: 'rgba(59, 130, 246, 0.3)' }}>
                        <Info size={16} style={{ color: '#3b82f6' }} />
                        <span style={{ color: '#93c5fd' }}>UI Preview Only - Registration coming soon</span>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        {/* Name Input */}
                        <div className="input-group">
                            <label htmlFor="name" className="input-label">
                                Full Name
                            </label>
                            <div className="input-wrapper">
                                <User className="input-icon" size={20} />
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`input input-with-icon ${errors.name ? 'input-error' : ''}`}
                                    placeholder="Enter your full name"
                                />
                            </div>
                            {errors.name && (
                                <div className="error-message">
                                    <AlertCircle size={14} />
                                    <span>{errors.name}</span>
                                </div>
                            )}
                        </div>

                        {/* Email Input */}
                        <div className="input-group">
                            <label htmlFor="email" className="input-label">
                                Email Address
                            </label>
                            <div className="input-wrapper">
                                <Mail className="input-icon" size={20} />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`input input-with-icon ${errors.email ? 'input-error' : ''}`}
                                    placeholder="student@tiet.edu"
                                />
                            </div>
                            {errors.email && (
                                <div className="error-message">
                                    <AlertCircle size={14} />
                                    <span>{errors.email}</span>
                                </div>
                            )}
                        </div>

                        {/* Enrollment ID Input */}
                        <div className="input-group">
                            <label htmlFor="enrollmentId" className="input-label">
                                Enrollment ID
                            </label>
                            <div className="input-wrapper">
                                <IdCard className="input-icon" size={20} />
                                <input
                                    type="text"
                                    id="enrollmentId"
                                    name="enrollmentId"
                                    value={formData.enrollmentId}
                                    onChange={handleChange}
                                    className={`input input-with-icon ${errors.enrollmentId ? 'input-error' : ''}`}
                                    placeholder="TIET2024001"
                                />
                            </div>
                            {errors.enrollmentId && (
                                <div className="error-message">
                                    <AlertCircle size={14} />
                                    <span>{errors.enrollmentId}</span>
                                </div>
                            )}
                        </div>

                        {/* Password Input */}
                        <div className="input-group">
                            <label htmlFor="password" className="input-label">
                                Password
                            </label>
                            <div className="input-wrapper">
                                <Lock className="input-icon" size={20} />
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`input input-with-icon ${errors.password ? 'input-error' : ''}`}
                                    placeholder="Create a password"
                                />
                            </div>
                            {errors.password && (
                                <div className="error-message">
                                    <AlertCircle size={14} />
                                    <span>{errors.password}</span>
                                </div>
                            )}
                        </div>

                        {/* Confirm Password Input */}
                        <div className="input-group">
                            <label htmlFor="confirmPassword" className="input-label">
                                Confirm Password
                            </label>
                            <div className="input-wrapper">
                                <Lock className="input-icon" size={20} />
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className={`input input-with-icon ${errors.confirmPassword ? 'input-error' : ''}`}
                                    placeholder="Confirm your password"
                                />
                            </div>
                            {errors.confirmPassword && (
                                <div className="error-message">
                                    <AlertCircle size={14} />
                                    <span>{errors.confirmPassword}</span>
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                        >
                            <span>Create Account</span>
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            Already have an account?{' '}
                            <Link to="/login" className="link-button">Sign In</Link>
                        </p>
                    </div>
                </div>

                {/* Back to Home */}
                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <Link to="/" className="btn btn-ghost">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default StudentRegistration;
