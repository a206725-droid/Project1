import { ArrowLeft, User, Target, Clock, Settings, Bell, HelpCircle } from 'lucide-react';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
}

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  return (
    <div className="h-screen bg-background flex flex-col">
      <div className="bg-gradient-to-r from-[#1e88e5] to-[#1565c0] px-6 pt-12 pb-6 rounded-b-[32px] shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white text-xl">Profile</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
            <User className="w-10 h-10 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-white text-xl mb-1">John Student</h2>
            <p className="text-white/80 text-sm">john.student@email.com</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto">
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border mb-6">
          <h3 className="text-foreground mb-4">Study Goals</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#e3f2fd] rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-foreground text-sm mb-1">Daily Study Target</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '75%' }} />
                  </div>
                  <span className="text-muted-foreground text-xs">3/4 hrs</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#e3f2fd] rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-foreground text-sm mb-1">Weekly Goal</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '85%' }} />
                  </div>
                  <span className="text-muted-foreground text-xs">17/20 hrs</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border mb-6 overflow-hidden">
          <button className="w-full flex items-center gap-4 px-6 py-4 hover:bg-muted/30 active:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <span className="text-foreground flex-1 text-left">Settings</span>
          </button>

          <div className="h-px bg-border" />

          <button className="w-full flex items-center gap-4 px-6 py-4 hover:bg-muted/30 active:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <span className="text-foreground flex-1 text-left">Notifications</span>
          </button>

          <div className="h-px bg-border" />

          <button className="w-full flex items-center gap-4 px-6 py-4 hover:bg-muted/30 active:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-[#e3f2fd] rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-primary" />
            </div>
            <span className="text-foreground flex-1 text-left">Help & Support</span>
          </button>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="text-foreground mb-3">About</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Version</span>
              <span className="text-foreground">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Build</span>
              <span className="text-foreground">2026.05.10</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
