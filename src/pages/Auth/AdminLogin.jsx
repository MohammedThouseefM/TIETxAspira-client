import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle, CheckCircle, Loader, Shield } from 'lucide-react';
import '../../assets/styles/LoginPage.css';

const AdminLogin = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [loginStatus, setLoginStatus] = useState(null);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        setLoginStatus(null);

        try {
            // Simulated admin login - frontend only
            await new Promise((resolve) => setTimeout(resolve, 800));

            // Mock admin authentication
            if (formData.email && formData.password) {
                setLoginStatus('success');

                // Navigate to admin dashboard after short delay
                setTimeout(() => {
                    // For now, redirect to student dashboard since admin dashboard might not exist
                    navigate('/dashboard');
                }, 1000);
            } else {
                throw new Error('Invalid credentials');
            }
        } catch (error) {
            setLoginStatus('error');
            setErrors({ submit: error.message || 'Login failed. Please try again.' });
        } finally {
            setIsLoading(false);
        }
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

                {/* Login Card */}
                <div className="login-card card">
                    <div className="login-header">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <Shield size={32} className="gradient-text" />
                        </div>
                        <h1>Admin Login</h1>
                        <p>Access the administrative dashboard</p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        {/* Email Input */}
                        <div className="input-group">
                            <label htmlFor="email" className="input-label">
                                Admin Email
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
                                    placeholder="admin@aspirasys.com"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.email && (
                                <div className="error-message">
                                    <AlertCircle size={14} />
                                    <span>{errors.email}</span>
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
                                    placeholder="Enter your password"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.password && (
                                <div className="error-message">
                                    <AlertCircle size={14} />
                                    <span>{errors.password}</span>
                                </div>
                            )}
                        </div>

                        {/* Submit Error */}
                        {errors.submit && (
                            <div className="submit-error">
                                <AlertCircle size={16} />
                                <span>{errors.submit}</span>
                            </div>
                        )}

                        {/* Success Message */}
                        {loginStatus === 'success' && (
                            <div className="success-message">
                                <CheckCircle size={16} />
                                <span>Login successful! Redirecting...</span>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader className="spinner" size={20} />
                                    <span>Signing in...</span>
                                </>
                            ) : (
                                <span>Sign In as Admin</span>
                            )}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            Not an admin?{' '}
                            <Link to="/login" className="link-button">Student Login</Link>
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

export default AdminLogin;
