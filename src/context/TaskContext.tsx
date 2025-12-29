import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Task } from '../types';

type TaskAction =
    | { type: 'ADD_TASK'; payload: Task }
    | { type: 'UPDATE_TASK'; payload: { id: string; task: Partial<Task> } }
    | { type: 'DELETE_TASK'; payload: string }
    | { type: 'SET_TASKS'; payload: Task[] };

interface TaskState {
    tasks: Task[];
}

interface TaskContextType {
    tasks: Task[];
    addTask: (task: Omit<Task, 'id'>) => void;
    updateTask: (id: string, task: Partial<Task>) => void;
    deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case 'ADD_TASK':
            return {
                ...state,
                tasks: [...state.tasks, action.payload],
            };

        case 'UPDATE_TASK':
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id ? { ...task, ...action.payload.task } : task
                ),
            };

        case 'DELETE_TASK':
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload),
            };

        case 'SET_TASKS':
            return {
                ...state,
                tasks: action.payload,
            };

        default:
            return state;
    }
};

interface TaskProviderProps {
    children: React.ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
    const [state, dispatch] = useReducer(taskReducer, { tasks: [] });

    // Load tasks from localStorage on initial render
    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
            dispatch({ type: 'SET_TASKS', payload: JSON.parse(savedTasks) });
        }
    }, []);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(state.tasks));
    }, [state.tasks]);

    const addTask = (task: Omit<Task, 'id'>) => {
        const newTask: Task = {
            ...task,
            id: Date.now().toString(),
        };
        dispatch({ type: 'ADD_TASK', payload: newTask });
    };

    const updateTask = (id: string, updatedTask: Partial<Task>) => {
        dispatch({ type: 'UPDATE_TASK', payload: { id, task: updatedTask } });
    };

    const deleteTask = (id: string) => {
        dispatch({ type: 'DELETE_TASK', payload: id });
    };

    return (
        <TaskContext.Provider value={{ tasks: state.tasks, addTask, updateTask, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
};

export const useTaskContext = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTaskContext must be used within a TaskProvider');
    }
    return context;
};