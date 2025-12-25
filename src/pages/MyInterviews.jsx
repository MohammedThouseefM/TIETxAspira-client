import { Users, Calendar, MapPin, Clock } from 'lucide-react';
import { interviews } from '../data/dummyData';
import '../assets/styles/SharedPages.css';

const MyInterviews = () => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'scheduled': return 'primary';
            case 'completed': return 'success';
            case 'cancelled': return 'error';
            default: return 'secondary';
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Interviews</h1>
                    <p className="page-subtitle">Manage your interview schedule and preparation</p>
                </div>
            </div>

            <div className="interviews-list">
                {interviews.map(interview => (
                    <div key={interview.id} className="interview-card card">
                        <div className="interview-header">
                            <div className="company-info">
                                <h3 className="company-name">{interview.company}</h3>
                                <p className="position-name">{interview.position}</p>
                            </div>
                            <span className={`status-badge status-${getStatusColor(interview.status)}`}>
                                {interview.status}
                            </span>
                        </div>

                        <div className="interview-details">
                            <div className="detail-item">
                                <Calendar size={18} />
                                <span>{interview.date}</span>
                            </div>
                            <div className="detail-item">
                                <Clock size={18} />
                                <span>{interview.time}</span>
                            </div>
                            <div className="detail-item">
                                <MapPin size={18} />
                                <span>{interview.mode}</span>
                            </div>
                            <div className="detail-item">
                                <Users size={18} />
                                <span>{interview.interviewer}</span>
                            </div>
                        </div>

                        <div className="interview-footer">
                            <span className="interview-type-badge">{interview.type}</span>
                            {interview.status === 'scheduled' && (
                                <button className="btn btn-primary btn-small">
                                    Join Interview
                                </button>
                            )}
                            {interview.status === 'completed' && (
                                <button className="btn btn-ghost btn-small">
                                    View Feedback
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyInterviews;
