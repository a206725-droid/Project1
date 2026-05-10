import { useState } from 'react';
import { GraduationCap, User, Lock } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (account === 'A206725' && password === '00000') {
      setError('');
      onLogin();
    } else {
      setError('账号或密码错误');
    }
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      <div className="bg-gradient-to-b from-[#1e88e5] to-[#1565c0] px-6 pt-16 pb-12 rounded-b-[32px] shadow-lg">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-[24px] flex items-center justify-center shadow-xl">
            <GraduationCap className="w-12 h-12 text-white" strokeWidth={1.5} />
          </div>
          <div className="text-center">
            <h1 className="text-white text-3xl mb-2">StudyTrack EDU</h1>
            <p className="text-white/80 text-sm">请登录您的账号</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 flex items-center">
        <div className="w-full space-y-5">
          <div>
            <label className="text-foreground text-sm mb-2 block">账号</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="请输入账号"
                className="w-full bg-input-background border border-border rounded-2xl pl-12 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label className="text-foreground text-sm mb-2 block">密码</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleLogin();
                  }
                }}
                className="w-full bg-input-background border border-border rounded-2xl pl-12 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-2xl px-4 py-3">
              <p className="text-destructive text-sm text-center">{error}</p>
            </div>
          )}

          <button
            onClick={handleLogin}
            className="w-full bg-primary text-white py-4 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            登录
          </button>
        </div>
      </div>

      <div className="px-6 pb-8 text-center">
        <p className="text-muted-foreground text-xs">
          SDG 4: Quality Education
        </p>
      </div>
    </div>
  );
}
