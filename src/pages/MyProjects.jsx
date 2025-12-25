import { FolderKanban, Users, Calendar, TrendingUp } from 'lucide-react';
import { projects } from '../data/dummyData';
import '../assets/styles/SharedPages.css';

const MyProjects = () => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'success';
            case 'in-progress': return 'primary';
            case 'pending': return 'warning';
            default: return 'secondary';
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Projects</h1>
                    <p className="page-subtitle">Track and manage your academic projects</p>
                </div>
                <button className="btn btn-primary">
                    <FolderKanban size={18} />
                    New Project
                </button>
            </div>

            <div className="projects-grid">
                {projects.map(project => (
                    <div key={project.id} className="project-card card">
                        <div className="project-header">
                            <span className={`status-badge status-${getStatusColor(project.status)}`}>
                                {project.status.replace('-', ' ')}
                            </span>
                            <span className="course-tag">{project.course}</span>
                        </div>

                        <h3 className="project-title">{project.name}</h3>
                        <p className="project-description">{project.description}</p>

                        <div className="project-meta">
                            <div className="meta-item">
                                <Users size={16} />
                                <span>{project.team.length} Members</span>
                            </div>
                            <div className="meta-item">
                                <Calendar size={16} />
                                <span>Due: {project.deadline}</span>
                            </div>
                        </div>

                        <div className="project-progress">
                            <div className="progress-header">
                                <TrendingUp size={16} />
                                <span>Progress: {project.progress}%</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${project.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="project-team">
                            <div className="team-avatars">
                                {project.team.slice(0, 3).map((member, idx) => (
                                    <div key={idx} className="team-avatar">
                                        {member.charAt(0)}
                                    </div>
                                ))}
                                {project.team.length > 3 && (
                                    <div className="team-avatar team-more">
                                        +{project.team.length - 3}
                                    </div>
                                )}
                            </div>
                            <button className="btn btn-ghost btn-small">View Details →</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyProjects;
