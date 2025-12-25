import { Link } from 'react-router-dom';
import { Sparkles, GraduationCap, Building2, Target, Users, Award, Briefcase, TrendingUp, BookOpen } from 'lucide-react';
import Navbar from '../components/Navbar';
import '../assets/styles/LandingPage.css';

const LandingPage = () => {
    return (
        <div className="landing-page">
            <Navbar />

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background">
                    <div className="hero-gradient"></div>
                    <div className="hero-grid"></div>
                </div>

                <div className="container hero-container">
                    <div className="hero-content">
                        <div className="hero-badge animate-fade-in">
                            <Sparkles size={16} />
                            <span>TIET × AspiraSys Partnership</span>
                        </div>

                        <h1 className="hero-title animate-fade-in">
                            Empowering <span className="gradient-text">Future Leaders</span> Through Innovation
                        </h1>

                        <p className="hero-description animate-fade-in">
                            A collaborative platform bridging academic excellence at TIET with industry expertise from AspiraSys,
                            creating opportunities for students to learn, grow, and excel in their professional journey.
                        </p>

                        <div className="hero-cta animate-fade-in">
                            <Link to="/login" className="btn btn-primary btn-large">
                                Student Login
                            </Link>
                            <Link to="/admin-login" className="btn btn-secondary btn-large">
                                Admin Login
                            </Link>
                        </div>

                        <div className="hero-stats animate-fade-in">
                            <div className="stat-item">
                                <div className="stat-number gradient-text">500+</div>
                                <div className="stat-label">Active Students</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number gradient-text">50+</div>
                                <div className="stat-label">Industry Projects</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number gradient-text">95%</div>
                                <div className="stat-label">Success Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">About the Partnership</h2>
                        <p className="section-subtitle">
                            Combining academic excellence with industry innovation to create exceptional learning experiences
                        </p>
                    </div>

                    <div className="about-content">
                        <div className="about-card card">
                            <div className="about-icon">
                                <GraduationCap size={32} />
                            </div>
                            <h3>TIET - Thapar Institute</h3>
                            <p>
                                One of India's premier engineering institutions, TIET has been at the forefront of
                                technical education for decades. With a legacy of academic excellence and innovation,
                                TIET nurtures future engineers and technology leaders who shape the world.
                            </p>
                        </div>

                        <div className="about-card card">
                            <div className="about-icon">
                                <Building2 size={32} />
                            </div>
                            <h3>AspiraSys</h3>
                            <p>
                                A leading technology solutions provider, AspiraSys brings cutting-edge industry expertise
                                and real-world project experience. Through this partnership, students gain exposure to
                                professional environments, modern development practices, and industry-standard workflows.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Platform Features</h2>
                        <p className="section-subtitle">
                            Everything you need to track your academic and professional growth
                        </p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card card">
                            <div className="feature-icon">
                                <BookOpen size={24} />
                            </div>
                            <h3>Course Management</h3>
                            <p>
                                Access and track all your enrolled courses, view schedules, and monitor your
                                academic progress in real-time.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">
                                <Briefcase size={24} />
                            </div>
                            <h3>Project Tracking</h3>
                            <p>
                                Manage industry projects, collaborate with teams, and showcase your work
                                to potential employers.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">
                                <Target size={24} />
                            </div>
                            <h3>Daily Goals</h3>
                            <p>
                                Set and track daily objectives, build productive habits, and stay focused
                                on your learning journey.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">
                                <Users size={24} />
                            </div>
                            <h3>Interview Preparation</h3>
                            <p>
                                Schedule mock interviews, receive feedback, and prepare for your dream job
                                with industry mentors.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">
                                <Award size={24} />
                            </div>
                            <h3>Achievements</h3>
                            <p>
                                Earn badges and certificates, track your accomplishments, and build a
                                portfolio that stands out.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">
                                <TrendingUp size={24} />
                            </div>
                            <h3>Performance Analytics</h3>
                            <p>
                                Visualize your progress with detailed analytics, identify areas for improvement,
                                and celebrate your growth.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to Begin Your Journey?</h2>
                        <p className="cta-description">
                            Join hundreds of students already transforming their careers through our platform.
                            Start tracking your progress, building your portfolio, and preparing for success today.
                        </p>
                        <div className="hero-cta">
                            <Link to="/register" className="btn btn-primary btn-large">
                                Register Now
                            </Link>
                            <Link to="/login" className="btn btn-secondary btn-large">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <span className="gradient-text">Aspira</span>
                                <span className="footer-separator">×</span>
                                <span>TIET</span>
                            </div>
                            <p className="footer-tagline">
                                Empowering students through the perfect blend of academic excellence and industry expertise.
                            </p>
                        </div>

                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Platform</h4>
                                <Link to="/login">Student Login</Link>
                                <Link to="/admin-login">Admin Login</Link>
                                <Link to="/register">Register</Link>
                            </div>

                            <div className="footer-column">
                                <h4>About</h4>
                                <a href="#about">TIET</a>
                                <a href="#about">AspiraSys</a>
                                <a href="#features">Features</a>
                            </div>

                            <div className="footer-column">
                                <h4>Support</h4>
                                <a href="#help">Help Center</a>
                                <a href="#contact">Contact Us</a>
                                <a href="#faq">FAQ</a>
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>&copy; 2024 TIET × AspiraSys. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
