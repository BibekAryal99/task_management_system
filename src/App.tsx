import React from 'react';
import './App.css';
import { TaskProvider } from './context/TaskContext';
import TaskManager from './components/TaskManager';

function App() {
    return (
        <TaskProvider>
            <div className="App">
                <header className="bg-blue-600 text-white p-4">
                    <h1 className="text-2xl font-bold">Task Management App</h1>
                </header>
                <main className="container mx-auto p-4">
                    <TaskManager />
                </main>
            </div>
        </TaskProvider>
    );
}

export default App;