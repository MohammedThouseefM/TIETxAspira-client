import { BookOpen, Clock, FileText, ExternalLink } from 'lucide-react';
import { courses } from '../data/dummyData';
import '../assets/styles/SharedPages.css';

const MyCourses = () => {
    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Courses</h1>
                    <p className="page-subtitle">Manage your enrolled courses and track progress</p>
                </div>
            </div>

            <div className="courses-grid">
                {courses.map(course => (
                    <div key={course.id} className="course-card card">
                        <div className="course-card-header">
                            <div className="course-icon">
                                <BookOpen size={24} />
                            </div>
                            <span className="course-badge">{course.credits} Credits</span>
                        </div>

                        <h3 className="course-card-title">{course.name}</h3>
                        <div className="course-card-meta">
                            <span className="course-code-badge">{course.code}</span>
                            <span className="course-instructor-name">{course.instructor}</span>
                        </div>

                        <div className="course-schedule">
                            <Clock size={16} />
                            <span>{course.schedule}</span>
                        </div>

                        <div className="course-next-class">
                            <strong>Next Class:</strong> {course.nextClass}
                        </div>

                        <div className="course-progress-section">
                            <div className="progress-header">
                                <span>Progress</span>
                                <span className="progress-percentage">{course.progress}%</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${course.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="course-actions">
                            <button className="btn btn-secondary btn-small">
                                <FileText size={16} />
                                Materials
                            </button>
                            <button className="btn btn-ghost btn-small">
                                <ExternalLink size={16} />
                                Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyCourses;
