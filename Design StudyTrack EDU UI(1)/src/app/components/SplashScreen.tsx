import { GraduationCap } from 'lucide-react';

interface SplashScreenProps {
  onStart: () => void;
}

export default function SplashScreen({ onStart }: SplashScreenProps) {
  return (
    <div className="h-screen bg-gradient-to-b from-[#1e88e5] to-[#1565c0] flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-8 animate-fade-in">
        <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-[32px] flex items-center justify-center shadow-2xl">
          <GraduationCap className="w-20 h-20 text-white" strokeWidth={1.5} />
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-white text-4xl tracking-tight">StudyTrack EDU</h1>
          <div className="flex items-center gap-2 justify-center">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">4</span>
            </div>
            <p className="text-white/90 text-base">Quality Education</p>
          </div>
          <p className="text-white/80 text-sm max-w-xs">
            Track your learning journey and achieve your academic goals
          </p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="mt-auto mb-16 w-full max-w-sm bg-white text-[#1e88e5] px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
      >
        Get Started
      </button>
    </div>
  );
}
