import { ArrowLeft, TrendingUp, Award, Target, Calendar } from 'lucide-react';

interface ProgressScreenProps {
  onNavigate: (screen: string) => void;
}

export default function ProgressScreen({ onNavigate }: ProgressScreenProps) {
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
          <h1 className="text-white text-xl">Progress Summary</h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto">
        <div className="bg-gradient-to-br from-[#1e88e5] to-[#1565c0] rounded-2xl p-6 shadow-lg mb-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white/80 text-sm">Overall Progress</p>
              <p className="text-2xl">80%</p>
            </div>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full shadow-lg" style={{ width: '80%' }} />
          </div>
          <p className="text-white/80 text-sm mt-3">Great work! You're on track to meet your goals</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-2xl p-4 shadow-sm border border-border text-center">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center mx-auto mb-2">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <p className="text-foreground text-xl mb-1">7</p>
            <p className="text-muted-foreground text-xs">Day Streak</p>
          </div>

          <div className="bg-card rounded-2xl p-4 shadow-sm border border-border text-center">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center mx-auto mb-2">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <p className="text-foreground text-xl mb-1">48</p>
            <p className="text-muted-foreground text-xs">Completed</p>
          </div>

          <div className="bg-card rounded-2xl p-4 shadow-sm border border-border text-center">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center mx-auto mb-2">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <p className="text-foreground text-xl mb-1">12</p>
            <p className="text-muted-foreground text-xs">Badges</p>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border mb-6">
          <h3 className="text-foreground mb-4">Subject Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-foreground text-sm">Mathematics</span>
                <span className="text-muted-foreground text-sm">85%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[#1e88e5] rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-foreground text-sm">Physics</span>
                <span className="text-muted-foreground text-sm">72%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[#42a5f5] rounded-full" style={{ width: '72%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-foreground text-sm">Chemistry</span>
                <span className="text-muted-foreground text-sm">90%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[#64b5f6] rounded-full" style={{ width: '90%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-foreground text-sm">Biology</span>
                <span className="text-muted-foreground text-sm">68%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[#90caf9] rounded-full" style={{ width: '68%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border mb-6">
          <h3 className="text-foreground mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#fef3c7] rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-[#f59e0b]" />
              </div>
              <div className="flex-1">
                <p className="text-foreground text-sm">Week Warrior</p>
                <p className="text-muted-foreground text-xs">Completed 7-day study streak</p>
              </div>
              <span className="text-muted-foreground text-xs">2 days ago</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#dbeafe] rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-[#1e88e5]" />
              </div>
              <div className="flex-1">
                <p className="text-foreground text-sm">Fast Learner</p>
                <p className="text-muted-foreground text-xs">Completed 10 tasks in one day</p>
              </div>
              <span className="text-muted-foreground text-xs">1 week ago</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#dcfce7] rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-[#22c55e]" />
              </div>
              <div className="flex-1">
                <p className="text-foreground text-sm">Math Master</p>
                <p className="text-muted-foreground text-xs">Achieved 85% in Mathematics</p>
              </div>
              <span className="text-muted-foreground text-xs">2 weeks ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
