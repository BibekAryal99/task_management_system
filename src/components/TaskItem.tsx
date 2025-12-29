import React, { useState } from 'react';
import { Task, Priority, Status } from '../types';

interface TaskItemProps {
    task: Task;
    onUpdate: (id: string, updatedTask: Partial<Task>) => void;
    onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(task.description || '');
    const [editDueDate, setEditDueDate] = useState(task.dueDate || '');
    const [editPriority, setEditPriority] = useState<Priority>(task.priority);
    const [editStatus, setEditStatus] = useState<Status>(task.status);

    const handleSave = () => {
        onUpdate(task.id, {
            title: editTitle.trim(),
            description: editDescription.trim(),
            dueDate: editDueDate || undefined,
            priority: editPriority,
            status: editStatus,
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditTitle(task.title);
        setEditDescription(task.description || '');
        setEditDueDate(task.dueDate || '');
        setEditPriority(task.priority);
        setEditStatus(task.status);
        setIsEditing(false);
    };

    const handleStatusChange = (newStatus: Status) => {
        onUpdate(task.id, { status: newStatus });
    };

    const formatDate = (dateString: string | undefined) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getPriorityColor = (priority: Priority) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800';
            case 'medium': return 'bg-yellow-100 text-yellow-800';
            case 'low': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusColor = (status: Status) => {
        switch (status) {
            case 'todo': return 'bg-gray-100 text-gray-800';
            case 'inProgress': return 'bg-yellow-100 text-yellow-800';
            case 'done': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
            {isEditing ? (
                <div className="space-y-4">
                    <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                    />

                    <textarea
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={3}
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                            <input
                                type="date"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={editDueDate}
                                onChange={(e) => setEditDueDate(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={editPriority}
                                onChange={(e) => setEditPriority(e.target.value as Priority)}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={editStatus}
                                onChange={(e) => setEditStatus(e.target.value as Status)}
                            >
                                <option value="todo">To Do</option>
                                <option value="inProgress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex space-x-2">
                        <button
                            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                            onClick={handleSave}
                        >
                            Save
                        </button>
                        <button
                            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <div>
                    <div className="flex justify-between items-start">
                        <div className="flex-1">
                            <h3 className="text-lg font-medium text-gray-900">{task.title}</h3>
                            {task.description && (
                                <p className="mt-1 text-gray-600">{task.description}</p>
                            )}
                        </div>

                        <div className="flex space-x-2">
                            <button
                                className="text-blue-600 hover:text-blue-800"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit
                            </button>
                            <button
                                className="text-red-600 hover:text-red-800"
                                onClick={() => onDelete(task.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(task.priority)}`}>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>

                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(task.status)}`}>
                            {task.status === 'inProgress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                        </span>

                        {task.dueDate && (
                            <span className="text-sm text-gray-500">
                                Due: {formatDate(task.dueDate)}
                            </span>
                        )}

                        <div className="ml-auto flex space-x-1">
                            <button
                                className={`px-3 py-1 text-xs rounded ${task.status === 'todo'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                                onClick={() => handleStatusChange('todo')}
                            >
                                To Do
                            </button>
                            <button
                                className={`px-3 py-1 text-xs rounded ${task.status === 'inProgress'
                                        ? 'bg-yellow-500 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                                onClick={() => handleStatusChange('inProgress')}
                            >
                                In Progress
                            </button>
                            <button
                                className={`px-3 py-1 text-xs rounded ${task.status === 'done'
                                        ? 'bg-green-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                                onClick={() => handleStatusChange('done')}
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskItem;