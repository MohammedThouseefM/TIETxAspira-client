import { Target, Plus, CheckCircle, Circle } from 'lucide-react';
import { useState } from 'react';
import '../assets/styles/SharedPages.css';

const DailyGoals = () => {
    const [goals, setGoals] = useState([
        { id: 1, text: 'Complete DSA Assignment 3', completed: true, priority: 'high' },
        { id: 2, text: 'Study for Database Quiz', completed: false, priority: 'high' },
        { id: 3, text: 'Work on ML project for 2 hours', completed: true, priority: 'medium' },
        { id: 4, text: 'Review Web Dev lecture notes', completed: false, priority: 'medium' },
        { id: 5, text: 'Practice coding problems', completed: false, priority: 'low' },
        { id: 6, text: 'Update project documentation', completed: false, priority: 'low' },
    ]);

    const toggleGoal = (id) => {
        setGoals(goals.map(goal =>
            goal.id === id ? { ...goal, completed: !goal.completed } : goal
        ));
    };

    const completedCount = goals.filter(g => g.completed).length;
    const completionRate = Math.round((completedCount / goals.length) * 100);

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Daily Goals</h1>
                    <p className="page-subtitle">Track your daily objectives and build productive habits</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} />
                    Add Goal
                </button>
            </div>

            <div className="goals-progress card">
                <div className="goals-progress-header">
                    <Target size={24} />
                    <div>
                        <h3>Today's Progress</h3>
                        <p>{completedCount} of {goals.length} goals completed</p>
                    </div>
                </div>
                <div className="progress-bar-large">
                    <div
                        className="progress-fill"
                        style={{ width: `${completionRate}%` }}
                    ></div>
                </div>
                <div className="progress-percentage-large">{completionRate}%</div>
            </div>

            <div className="goals-list">
                {goals.map(goal => (
                    <div
                        key={goal.id}
                        className={`goal-item card ${goal.completed ? 'goal-completed' : ''}`}
                        onClick={() => toggleGoal(goal.id)}
                    >
                        <div className="goal-checkbox">
                            {goal.completed ? (
                                <CheckCircle size={24} className="goal-check-icon" />
                            ) : (
                                <Circle size={24} className="goal-circle-icon" />
                            )}
                        </div>
                        <div className="goal-content">
                            <span className={`goal-text ${goal.completed ? 'goal-text-completed' : ''}`}>
                                {goal.text}
                            </span>
                            <span className={`priority-tag priority-${goal.priority}`}>
                                {goal.priority}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DailyGoals;
