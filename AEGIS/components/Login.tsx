
import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { Zap, Shield, User, Lock, Loader2, AlertCircle, Info } from 'lucide-react';
import { UserProfile } from '../types';
import { authenticateUser } from '../lib/db';

interface LoginProps {
  onLogin: (user: UserProfile) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Credentials requested: Admin / Admin
      const userProfile = await authenticateUser(username, password);
      
      if (userProfile) {
        onLogin(userProfile);
      } else {
        setError('Authentication Failed: Verify Security Credentials.');
      }
    } catch (err) {
      setError('System core communication failure.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2D4356] p-4">
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-[#EAB2A0]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-[#A76F6F]/10 blur-[150px] rounded-full pointer-events-none" />

      <GlassCard className="w-full max-w-md p-10 relative border-[#EAB2A0]/20" hoverable={false} accent="peach">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#EAB2A0] to-transparent opacity-20 animate-[scan_3s_linear_infinite]" />

        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#EAB2A0] to-[#A76F6F] flex items-center justify-center shadow-2xl shadow-[#EAB2A0]/20 mx-auto mb-6">
            <Zap className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-widest mb-2">A E G I S</h1>
          <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">Integrated Intelligence OS</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#EAB2A0] transition-colors w-5 h-5" />
              <input 
                type="text" 
                placeholder="USERNAME"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full bg-[#435B66]/20 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-[#EAB2A0]/50 transition-all font-bold text-sm tracking-widest uppercase"
                required
                disabled={loading}
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#EAB2A0] transition-colors w-5 h-5" />
              <input 
                type="password" 
                placeholder="PASSWORD"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-[#435B66]/20 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-[#EAB2A0]/50 transition-all font-bold text-sm tracking-widest uppercase"
                required
                disabled={loading}
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-[#A76F6F]/10 border border-[#A76F6F]/20 text-[#A76F6F] animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <p className="text-[10px] font-black uppercase tracking-widest leading-tight">{error}</p>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-5 rounded-2xl bg-[#EAB2A0] text-[#2D4356] font-black uppercase tracking-widest hover:scale-[1.02] hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-[#EAB2A0]/20 flex items-center justify-center gap-3 mt-4"
          >
            {loading ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ) : (
              <>INITIALIZE SESSION <Shield className="w-4 h-4" /></>
            )}
          </button>
        </form>

        <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/5">
           <div className="flex items-start gap-3">
             <Info className="w-4 h-4 text-white/20 mt-0.5" />
             <p className="text-[9px] text-white/30 uppercase font-bold leading-relaxed tracking-wider">
               Admin: Admin / Admin | Students: student_01 / 1710
             </p>
           </div>
        </div>
      </GlassCard>
    </div>
  );
};
