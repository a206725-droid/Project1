import { useState } from 'react';
import { ArrowLeft, Calendar, Clock, Flag } from 'lucide-react';
import type { Task } from './HomeDashboard';

interface AddTaskScreenProps {
  onNavigate: (screen: string) => void;
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
}

export default function AddTaskScreen({ onNavigate, onAddTask }: AddTaskScreenProps) {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [deadline, setDeadline] = useState('');

  const handleSave = () => {
    if (subject && description) {
      onAddTask({
        subject,
        description,
        duration: duration || '1h',
        priority,
        deadline,
      });
      onNavigate('home');
    }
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
          <h1 className="text-white text-xl">Add Study Task</h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto">
        <div className="space-y-5">
          <div>
            <label className="text-foreground text-sm mb-2 block">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Mathematics - Calculus"
              className="w-full bg-input-background border border-border rounded-2xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label className="text-foreground text-sm mb-2 block">Task Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what you need to study..."
              rows={3}
              className="w-full bg-input-background border border-border rounded-2xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>

          <div>
            <label className="text-foreground text-sm mb-2 block">Study Duration</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 2h 30m"
                className="w-full bg-input-background border border-border rounded-2xl pl-12 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label className="text-foreground text-sm mb-2 block">Priority Level</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setPriority('high')}
                className={`py-3 rounded-2xl border transition-all ${
                  priority === 'high'
                    ? 'bg-[#fef3c7] border-[#f59e0b] text-[#92400e]'
                    : 'bg-input-background border-border text-muted-foreground'
                }`}
              >
                <Flag className="w-4 h-4 mx-auto mb-1" />
                <span className="text-xs">High</span>
              </button>
              <button
                onClick={() => setPriority('medium')}
                className={`py-3 rounded-2xl border transition-all ${
                  priority === 'medium'
                    ? 'bg-[#dbeafe] border-[#3b82f6] text-[#1e40af]'
                    : 'bg-input-background border-border text-muted-foreground'
                }`}
              >
                <Flag className="w-4 h-4 mx-auto mb-1" />
                <span className="text-xs">Medium</span>
              </button>
              <button
                onClick={() => setPriority('low')}
                className={`py-3 rounded-2xl border transition-all ${
                  priority === 'low'
                    ? 'bg-[#dcfce7] border-[#22c55e] text-[#166534]'
                    : 'bg-input-background border-border text-muted-foreground'
                }`}
              >
                <Flag className="w-4 h-4 mx-auto mb-1" />
                <span className="text-xs">Low</span>
              </button>
            </div>
          </div>

          <div>
            <label className="text-foreground text-sm mb-2 block">Deadline</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-input-background border border-border rounded-2xl pl-12 pr-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-border bg-card">
        <button
          onClick={handleSave}
          className="w-full bg-primary text-white py-4 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          Save Task
        </button>
      </div>
    </div>
  );
}
