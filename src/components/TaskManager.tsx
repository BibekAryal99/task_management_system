import React, { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import { Task } from '../types';
import { useTaskContext } from '../context/TaskContext';

const TaskManager: React.FC = () => {
    const { tasks, addTask, updateTask, deleteTask } = useTaskContext();
    const [filter, setFilter] = useState<'all' | 'todo' | 'inProgress' | 'done'>('all');
    const [searchTerm, setSearchTerm] = useState('');

    // Filter tasks based on status and search term
    const filteredTasks = tasks.filter(task => {
        const matchesStatus = filter === 'all' ||
            (filter === 'todo' && task.status === 'todo') ||
            (filter === 'inProgress' && task.status === 'inProgress') ||
            (filter === 'done' && task.status === 'done');

        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));

        return matchesStatus && matchesSearch;
    });

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
                <TaskForm onSubmit={addTask} />
            </div>

            <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`px-4 py-2 rounded-lg ${filter === 'todo' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                        onClick={() => setFilter('todo')}
                    >
                        To Do
                    </button>
                    <button
                        className={`px-4 py-2 rounded-lg ${filter === 'inProgress' ? 'bg-yellow-500 text-white' : 'bg-gray-200'}`}
                        onClick={() => setFilter('inProgress')}
                    >
                        In Progress
                    </button>
                    <button
                        className={`px-4 py-2 rounded-lg ${filter === 'done' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
                        onClick={() => setFilter('done')}
                    >
                        Done
                    </button>
                </div>
            </div>

            <TaskList
                tasks={filteredTasks}
                onUpdate={updateTask}
                onDelete={deleteTask}
            />
        </div>
    );
};

export default TaskManager;