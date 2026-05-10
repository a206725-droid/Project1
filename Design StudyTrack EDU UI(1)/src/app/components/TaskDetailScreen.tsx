import { ArrowLeft, Clock, Calendar, Flag, Edit, Trash2, CheckCircle } from 'lucide-react';
import type { Task } from './HomeDashboard';

interface TaskDetailScreenProps {
  onNavigate: (screen: string) => void;
  task?: Task;
}

export default function TaskDetailScreen({ onNavigate, task }: TaskDetailScreenProps) {
  if (!task) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Task not found</p>
      </div>
    );
  }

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
    if (!deadline) return 'No deadline set';
    const date = new Date(deadline);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  return (
    <div className="h-screen bg-background flex flex-col">
      <div className="bg-gradient-to-r from-[#1e88e5] to-[#1565c0] px-6 pt-12 pb-6 rounded-b-[32px] shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white text-xl">Task Details</h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto">
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border mb-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h2 className="text-foreground text-xl mb-2">{task.subject}</h2>
              <p className="text-muted-foreground text-sm">{task.description}</p>
            </div>
            <span className={`${getPriorityColor(task.priority)} text-xs px-3 py-1 rounded-full flex items-center gap-1 ml-2 capitalize`}>
              <Flag className="w-3 h-3" />
              {task.priority}
            </span>
          </div>

          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs">Study Duration</p>
                <p className="text-foreground text-sm">{task.duration}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-muted-foreground">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs">Deadline</p>
                <p className="text-foreground text-sm">{formatDeadline(task.deadline)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border mb-4">
          <h3 className="text-foreground mb-3">Progress Tracking</h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Completion</span>
                <span className="text-foreground text-sm">40%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '40%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Time Spent</span>
                <span className="text-foreground text-sm">1h 00m / 2h 30m</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '40%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="text-foreground mb-3">Study Notes</h3>
          <p className="text-muted-foreground text-sm">
            Focus on understanding the fundamental theorem of calculus and practice integration by substitution.
            Review examples from lectures and complete exercises 7.1-7.15.
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-border bg-card space-y-3">
        <button className="w-full bg-primary text-white py-4 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2">
          <CheckCircle className="w-5 h-5" />
          Mark as Complete
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button className="bg-secondary text-secondary-foreground py-3 rounded-full border border-border active:scale-95 transition-transform flex items-center justify-center gap-2">
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button className="bg-destructive/10 text-destructive py-3 rounded-full border border-destructive/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
