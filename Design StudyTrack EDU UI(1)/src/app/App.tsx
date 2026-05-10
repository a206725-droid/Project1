import { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import HomeDashboard from './components/HomeDashboard';
import AddTaskScreen from './components/AddTaskScreen';
import TaskDetailScreen from './components/TaskDetailScreen';
import ProgressScreen from './components/ProgressScreen';
import ProfileScreen from './components/ProfileScreen';
import type { Task } from './components/HomeDashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('splash');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setTasks([newTask, ...tasks]);
  };

  const handleTaskClick = (taskId: string) => {
    setSelectedTaskId(taskId);
    setCurrentScreen('task-detail');
  };

  const selectedTask = tasks.find(task => task.id === selectedTaskId);

  return (
    <div className="size-full flex items-center justify-center bg-background">
      <div className="w-full h-full bg-background overflow-hidden">
        {currentScreen === 'splash' && (
          <SplashScreen onStart={() => handleNavigate('login')} />
        )}
        {currentScreen === 'login' && (
          <LoginScreen onLogin={() => handleNavigate('home')} />
        )}
        {currentScreen === 'home' && (
          <HomeDashboard
            onNavigate={handleNavigate}
            tasks={tasks}
            onTaskClick={handleTaskClick}
          />
        )}
        {currentScreen === 'add-task' && (
          <AddTaskScreen
            onNavigate={handleNavigate}
            onAddTask={handleAddTask}
          />
        )}
        {currentScreen === 'task-detail' && (
          <TaskDetailScreen
            onNavigate={handleNavigate}
            task={selectedTask}
          />
        )}
        {currentScreen === 'progress' && (
          <ProgressScreen onNavigate={handleNavigate} />
        )}
        {currentScreen === 'profile' && (
          <ProfileScreen onNavigate={handleNavigate} />
        )}
      </div>
    </div>
  );
}