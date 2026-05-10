import { Plus, BookOpen, Clock, Target, TrendingUp } from 'lucide-react';

export interface Task {
  id: string;
  subject: string;
  description: string;
  duration: string;
  priority: 'high' | 'medium' | 'low';
  deadline: string;
  createdAt: Date;
}

interface HomeDashboardProps {
  onNavigate: (screen: string) => void;
  tasks: Task[];
  onTaskClick: (taskId: string) => void;
}

export default function HomeDashboard({ onNavigate, tasks = [], onTaskClick }: HomeDashboardProps) {
  const activeTasks = tasks.length;
  const completedTasks = 0; // 可以后续添加完成状态
  const progressPercentage = tasks.length > 0 ? Math.round((completedTasks / (tasks.length + completedTasks)) * 100) : 0;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-[#fef3c7] text-[#92400e]';
      case 'medium':
        return 'bg-[#dbeafe] text-[#1e40af]';
      case 'low':
        return 'bg-[#dcfce7] text-[#166534]';
      default:
        return 'bg-[#dbeafe] text-[#1e40af]';
    }
  };

  const formatDeadline = (deadline: string) => {
    if (!deadline) return 'No deadline';
    const date = new Date(deadline);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Due: Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Due: Tomorrow';
    } else {
      return `Due: ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
    }
  };
  return (
    <div className="h-screen bg-background flex flex-col">
      <div className="bg-gradient-to-r from-[#1e88e5] to-[#1565c0] px-6 pt-12 pb-8 rounded-b-[32px] shadow-lg">
        <h1 className="text-white text-2xl mb-2">Hello, Student!</h1>
        <p className="text-white/80 text-sm">Keep up the great work today</p>
      </div>

      <div className="flex-1 px-6 -mt-6 pb-24 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center mb-3">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <p className="text-muted-foreground text-xs mb-1">Active Tasks</p>
            <p className="text-foreground text-2xl">{activeTasks}</p>
          </div>

          <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center mb-3">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <p className="text-muted-foreground text-xs mb-1">Study Hours</p>
            <p className="text-foreground text-2xl">24.5</p>
          </div>

          <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center mb-3">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <p className="text-muted-foreground text-xs mb-1">Completed</p>
            <p className="text-foreground text-2xl">{completedTasks}</p>
          </div>

          <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center mb-3">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <p className="text-muted-foreground text-xs mb-1">Progress</p>
            <p className="text-foreground text-2xl">{progressPercentage}%</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-foreground text-lg">Today's Tasks</h2>
            <button className="text-primary text-sm">View All</button>
          </div>

          <div className="space-y-3">
            {tasks.length === 0 ? (
              <div className="bg-card rounded-2xl p-8 shadow-sm border border-border text-center">
                <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No tasks yet</p>
                <p className="text-muted-foreground text-xs mt-1">Click the + button to add your first study task</p>
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => onTaskClick(task.id)}
                  className="bg-card rounded-2xl p-4 shadow-sm border border-border active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="text-foreground mb-1">{task.subject}</p>
                      <p className="text-muted-foreground text-xs">{task.description}</p>
                    </div>
                    <span className={`${getPriorityColor(task.priority)} text-xs px-3 py-1 rounded-full capitalize ml-2 whitespace-nowrap`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground text-xs">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {task.duration}
                    </span>
                    <span>{formatDeadline(task.deadline)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => onNavigate('add-task')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow active:scale-95"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>

      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3 safe-area-bottom">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-primary">
            <BookOpen className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => onNavigate('add-task')}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
            <Plus className="w-5 h-5" />
            <span className="text-xs">Add</span>
          </button>
          <button
            onClick={() => onNavigate('progress')}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs">Progress</span>
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
            <Target className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
