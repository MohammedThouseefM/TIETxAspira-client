import { User, Mail, Phone, MapPin, Calendar, Award, Edit } from 'lucide-react';
import { userProfile, skills } from '../data/dummyData';
import '../assets/styles/SharedPages.css';

const MyProfile = () => {
    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Profile</h1>
                    <p className="page-subtitle">Manage your personal information and preferences</p>
                </div>
                <button className="btn btn-primary">
                    <Edit size={18} />
                    Edit Profile
                </button>
            </div>

            <div className="profile-layout">
                {/* Profile Card */}
                <div className="profile-card card">
                    <div className="profile-avatar-large">
                        {userProfile.name.charAt(0)}
                    </div>
                    <h2 className="profile-name">{userProfile.name}</h2>
                    <p className="profile-enrollment">{userProfile.enrollmentId}</p>
                    <p className="profile-department">{userProfile.department}</p>

                    <div className="profile-stats">
                        <div className="profile-stat">
                            <div className="profile-stat-value gradient-text">{userProfile.cgpa}</div>
                            <div className="profile-stat-label">CGPA</div>
                        </div>
                        <div className="profile-stat">
                            <div className="profile-stat-value gradient-text">{userProfile.semester}</div>
                            <div className="profile-stat-label">Current</div>
                        </div>
                    </div>
                </div>

                {/* Details Section */}
                <div className="profile-details">
                    <div className="details-section card">
                        <h3 className="details-title">Personal Information</h3>
                        <div className="details-grid">
                            <div className="detail-item">
                                <Mail size={18} />
                                <div>
                                    <div className="detail-label">Email</div>
                                    <div className="detail-value">{userProfile.email}</div>
                                </div>
                            </div>

                            <div className="detail-item">
                                <Phone size={18} />
                                <div>
                                    <div className="detail-label">Phone</div>
                                    <div className="detail-value">{userProfile.phone}</div>
                                </div>
                            </div>

                            <div className="detail-item">
                                <MapPin size={18} />
                                <div>
                                    <div className="detail-label">Location</div>
                                    <div className="detail-value">{userProfile.location}</div>
                                </div>
                            </div>

                            <div className="detail-item">
                                <Calendar size={18} />
                                <div>
                                    <div className="detail-label">Date of Birth</div>
                                    <div className="detail-value">{userProfile.dateOfBirth}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="details-section card">
                        <h3 className="details-title">Academic Information</h3>
                        <div className="details-grid">
                            <div className="detail-item">
                                <Award size={18} />
                                <div>
                                    <div className="detail-label">Batch</div>
                                    <div className="detail-value">{userProfile.batch}</div>
                                </div>
                            </div>

                            <div className="detail-item">
                                <User size={18} />
                                <div>
                                    <div className="detail-label">Enrollment ID</div>
                                    <div className="detail-value">{userProfile.enrollmentId}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="details-section card">
                        <h3 className="details-title">Skills & Expertise</h3>
                        <div className="skills-container">
                            {skills.map((skill, idx) => (
                                <span key={idx} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;
