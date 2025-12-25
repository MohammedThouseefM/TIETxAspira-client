import { Clock, Calendar, Plus } from 'lucide-react';
import { timesheets } from '../data/dummyData';
import '../assets/styles/SharedPages.css';

const MyTimesheets = () => {
    const totalHours = timesheets.reduce((sum, ts) => sum + ts.hours, 0);
    const thisWeekHours = timesheets.slice(0, 4).reduce((sum, ts) => sum + ts.hours, 0);

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Timesheets</h1>
                    <p className="page-subtitle">Track your project hours and activities</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} />
                    Log Hours
                </button>
            </div>

            <div className="stats-row">
                <div className="stat-box card">
                    <Clock className="stat-box-icon" size={24} />
                    <div className="stat-box-content">
                        <div className="stat-box-value">{thisWeekHours}h</div>
                        <div className="stat-box-label">This Week</div>
                    </div>
                </div>
                <div className="stat-box card">
                    <Calendar className="stat-box-icon" size={24} />
                    <div className="stat-box-content">
                        <div className="stat-box-value">{totalHours}h</div>
                        <div className="stat-box-label">Total Hours</div>
                    </div>
                </div>
            </div>

            <div className="table-container card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Project</th>
                            <th>Task</th>
                            <th>Hours</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {timesheets.map(ts => (
                            <tr key={ts.id}>
                                <td>{ts.date}</td>
                                <td className="table-project">{ts.project}</td>
                                <td>{ts.task}</td>
                                <td className="table-hours">{ts.hours}h</td>
                                <td>
                                    <span className={`status-badge status-${ts.status === 'approved' ? 'success' : 'warning'}`}>
                                        {ts.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyTimesheets;
