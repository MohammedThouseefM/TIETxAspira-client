import { Trophy, Award, Star, Medal } from 'lucide-react';
import { achievements } from '../data/dummyData';
import '../assets/styles/SharedPages.css';

const Achievements = () => {
    const stats = [
        { label: 'Total Achievements', value: '12' },
        { label: 'This Semester', value: '5' },
        { label: 'Competitions Won', value: '3' },
    ];

    const iconMap = {
        Trophy,
        Award,
        Medal,
        Star
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Achievements</h1>
                    <p className="page-subtitle">Celebrate your milestones and accomplishments</p>
                </div>
            </div>

            <div className="achievement-stats">
                {stats.map((stat, idx) => (
                    <div key={idx} className="achievement-stat card">
                        <div className="achievement-stat-value gradient-text">{stat.value}</div>
                        <div className="achievement-stat-label">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="achievements-grid">
                {achievements.map(achievement => {
                    const Icon = iconMap[achievement.icon];
                    return (
                        <div key={achievement.id} className={`achievement-card card achievement-${achievement.color}`}>
                            <div className="achievement-icon">
                                <Icon size={32} />
                            </div>
                            <div className="achievement-content">
                                <span className="achievement-category">{achievement.category}</span>
                                <h3 className="achievement-title">{achievement.title}</h3>
                                <p className="achievement-description">{achievement.description}</p>
                                <span className="achievement-date">{achievement.date}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Achievements;
