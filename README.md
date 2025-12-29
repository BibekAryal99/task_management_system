# Task Management App

A React-based task management application with features for creating, editing, and organizing tasks.

## Features

- **CRUD Operations**: Create, read, update, and delete tasks
- **Task Status**: Track tasks with 'To Do', 'In Progress', and 'Done' statuses
- **Due Dates & Priority**: Assign due dates and priority levels to tasks
- **Search & Filter**: Search tasks by title/description and filter by status
- **Local Storage**: Tasks are persisted in browser's local storage
- **Responsive Design**: Works well on different screen sizes

## Technologies Used

- React with TypeScript
- Context API for state management
- Tailwind CSS for styling
- Local Storage for data persistence

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Project Structure

```
src/
├── components/          # React components
│   ├── TaskManager.tsx  # Main task management component
│   ├── TaskForm.tsx     # Form for adding/editing tasks
│   ├── TaskList.tsx     # List of tasks
│   └── TaskItem.tsx     # Individual task component
├── context/             # React context for state management
│   └── TaskContext.tsx  # Task state management
├── types/               # TypeScript type definitions
│   └── index.ts         # Task-related type definitions
├── App.tsx              # Main application component
└── index.tsx            # Entry point
```

## Functionality

- **Add Task**: Use the form to create new tasks with title, description, due date, priority, and status
- **Edit Task**: Click the "Edit" button on any task to modify its details
- **Delete Task**: Click the "Delete" button to remove a task
- **Update Status**: Use the status buttons to quickly change a task's status
- **Filter Tasks**: Use the filter buttons to show tasks with specific statuses
- **Search Tasks**: Use the search input to find tasks by title or description