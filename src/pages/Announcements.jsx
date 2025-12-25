import { Bell, Calendar, AlertCircle } from 'lucide-react';
import { announcements } from '../data/dummyData';
import '../assets/styles/SharedPages.css';

const Announcements = () => {
    const getTypeColor = (type) => {
        switch (type) {
            case 'important': return 'error';
            case 'placement': return 'success';
            case 'academic': return 'primary';
            case 'event': return 'secondary';
            default: return 'secondary';
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'important': return AlertCircle;
            case 'placement': return Bell;
            default: return Calendar;
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Announcements</h1>
                    <p className="page-subtitle">Stay updated with latest news and notifications</p>
                </div>
            </div>

            <div className="announcements-list">
                {announcements.map(announcement => {
                    const Icon = getTypeIcon(announcement.type);
                    return (
                        <div key={announcement.id} className="announcement-card card">
                            <div className="announcement-header">
                                <div className="announcement-icon-wrapper">
                                    <Icon size={20} />
                                </div>
                                <div className="announcement-meta">
                                    <span className={`announcement-type status-badge status-${getTypeColor(announcement.type)}`}>
                                        {announcement.type}
                                    </span>
                                    <span className="announcement-date">{announcement.date}</span>
                                </div>
                            </div>

                            <h3 className="announcement-title">{announcement.title}</h3>
                            <p className="announcement-content">{announcement.content}</p>

                            <div className="announcement-footer">
                                <span className="announcement-author">Posted by {announcement.author}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Announcements;
