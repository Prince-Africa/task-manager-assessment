import { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import type { TaskStats } from '../types';

const TaskStatistics = () => {
    const { tasks } = useTasks();
    const [stats, setStats] = useState<TaskStats>({ total: 0, completed: 0, pending: 0 });

    useEffect(() => {
        const newStats = {
            total: tasks.length,
            completed: tasks.filter((t) => t.completed).length,
            pending: tasks.filter((t) => !t.completed).length,
        };
        setStats(newStats);
    }, [tasks, stats]); 

    return (
        <div className="w-full mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg shadow-lg p-6 text-white">
                <h2 className="text-4xl font-bold mb-4">Task Statistics</h2>
                <div className="flex gap-4">
                    <div className="text-center">
                        <div className="text-6xl font-bold">{stats.total}</div>
                        <div className="text-sm opacity-90">Total</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold">{stats.completed}</div>
                        <div className="text-sm opacity-90">Completed</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold">{stats.pending}</div>
                        <div className="text-sm opacity-90">Pending</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskStatistics;
