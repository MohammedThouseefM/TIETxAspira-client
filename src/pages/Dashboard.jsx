import { TrendingUp, BookOpen, FolderKanban, Award, Target, Clock } from 'lucide-react';
import '../assets/styles/Dashboard.css';

const Dashboard = () => {
    const stats = [
        { icon: BookOpen, label: 'Active Courses', value: '6', change: '+2 this semester', color: 'primary' },
        { icon: FolderKanban, label: 'Ongoing Projects', value: '4', change: '2 due this week', color: 'secondary' },
        { icon: Award, label: 'Achievements', value: '12', change: '+3 this month', color: 'success' },
        { icon: Target, label: 'Goals Completed', value: '85%', change: '+12% this week', color: 'warning' },
    ];

    const recentCourses = [
        { id: 1, name: 'Data Structures & Algorithms', code: 'CSE201', progress: 75, instructor: 'Dr. Sharma' },
        { id: 2, name: 'Web Development', code: 'CSE305', progress: 60, instructor: 'Prof. Kumar' },
        { id: 3, name: 'Machine Learning', code: 'CSE401', progress: 45, instructor: 'Dr. Patel' },
    ];

    const upcomingTasks = [
        { id: 1, title: 'DSA Assignment 3', course: 'CSE201', dueDate: 'Dec 28', priority: 'high' },
        { id: 2, title: 'Web Dev Project Demo', course: 'CSE305', dueDate: 'Dec 30', priority: 'high' },
        { id: 3, title: 'ML Lab Report', course: 'CSE401', dueDate: 'Jan 2', priority: 'medium' },
        { id: 4, title: 'Database Quiz', course: 'CSE202', dueDate: 'Jan 5', priority: 'low' },
    ];

    return (
        <div className="dashboard-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Welcome Back! 👋</h1>
                    <p className="page-subtitle">Here's what's happening with your academic journey</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className={`stat-card card stat-${stat.color}`}>
                            <div className="stat-icon">
                                <Icon size={24} />
                            </div>
                            <div className="stat-content">
                                <div className="stat-label">{stat.label}</div>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-change">{stat.change}</div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="dashboard-grid">
                {/* Recent Courses */}
                <div className="dashboard-section card">
                    <div className="section-header-inline">
                        <h2 className="section-title-small">Recent Courses</h2>
                        <a href="/dashboard/courses" className="view-all-link">View All →</a>
                    </div>

                    <div className="courses-list">
                        {recentCourses.map(course => (
                            <div key={course.id} className="course-item">
                                <div className="course-info">
                                    <div className="course-name">{course.name}</div>
                                    <div className="course-meta">
                                        <span className="course-code">{course.code}</span>
                                        <span className="course-separator">•</span>
                                        <span className="course-instructor">{course.instructor}</span>
                                    </div>
                                </div>
                                <div className="course-progress">
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${course.progress}%` }}
                                        ></div>
                                    </div>
                                    <span className="progress-text">{course.progress}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Upcoming Tasks */}
                <div className="dashboard-section card">
                    <div className="section-header-inline">
                        <h2 className="section-title-small">Upcoming Tasks</h2>
                        <a href="/dashboard/goals" className="view-all-link">View All →</a>
                    </div>

                    <div className="tasks-list">
                        {upcomingTasks.map(task => (
                            <div key={task.id} className="task-item">
                                <div className={`task-priority priority-${task.priority}`}></div>
                                <div className="task-content">
                                    <div className="task-title">{task.title}</div>
                                    <div className="task-meta">
                                        <span className="task-course">{task.course}</span>
                                        <span className="task-separator">•</span>
                                        <span className="task-due">Due {task.dueDate}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <h2 className="section-title-small">Quick Actions</h2>
                <div className="actions-grid">
                    <button className="action-card card">
                        <Clock size={24} />
                        <span>Log Timesheet</span>
                    </button>
                    <button className="action-card card">
                        <FolderKanban size={24} />
                        <span>New Project</span>
                    </button>
                    <button className="action-card card">
                        <Target size={24} />
                        <span>Set Goal</span>
                    </button>
                    <button className="action-card card">
                        <TrendingUp size={24} />
                        <span>View Analytics</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
