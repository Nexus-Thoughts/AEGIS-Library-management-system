
import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { Flame, BookOpen, Brain, Clock, Zap, BookMarked, Quote, Star, Sparkles } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { LibraryScout } from '../components/LibraryScout';

const attentionData = [
  { name: 'Analytical', value: 45, color: '#EAB2A0' },
  { name: 'Creative', value: 25, color: '#A76F6F' },
  { name: 'Focused', value: 30, color: '#435B66' },
];

const intensityData = [
  { name: 'Mon', intensity: 45 },
  { name: 'Tue', intensity: 30 },
  { name: 'Wed', intensity: 85 },
  { name: 'Thu', intensity: 55 },
  { name: 'Fri', intensity: 40 },
  { name: 'Sat', intensity: 100 },
  { name: 'Sun', intensity: 90 },
];

export const ReaderDashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 max-w-6xl mx-auto">
      <div className="flex flex-col gap-8">
        {/* Reading Personality & Interest Profile - Centralized Layout */}
        <div className="w-full">
          <GlassCard className="bg-gradient-to-br from-[#435B66]/60 to-[#2D4356]/40 border-[#EAB2A0]/10 p-10 md:p-14" accent="peach" hoverable={false}>
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <div className="mb-12">
                <h2 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter leading-tight">The Deep Explorer</h2>
                <p className="text-white/60 text-xl md:text-2xl font-light">Your reading soul is <span className="text-[#EAB2A0] font-bold">82% Analytical</span>.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-12">
                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 group hover:border-[#EAB2A0]/30 transition-all flex flex-col items-center justify-center">
                  <Brain className="text-[#EAB2A0] mb-4 w-10 h-10" />
                  <p className="text-xs text-white/40 uppercase font-black tracking-[0.3em] mb-2">Cognitive Load</p>
                  <p className="text-4xl font-black text-white">Heavy</p>
                </div>
                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 group hover:border-[#A76F6F]/30 transition-all flex flex-col items-center justify-center">
                  <Clock className="text-[#A76F6F] mb-4 w-10 h-10" />
                  <p className="text-xs text-white/40 uppercase font-black tracking-[0.3em] mb-2">Ideal Rhythm</p>
                  <p className="text-4xl font-black text-white">Late Night</p>
                </div>
              </div>

              <div className="w-full flex flex-col lg:flex-row items-center gap-12 mt-4">
                <div className="h-64 flex-1 w-full bg-white/5 rounded-[3rem] p-8 border border-white/5">
                  <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.3em] mb-6 text-left">Reading Intensity Cycle</p>
                  <ResponsiveContainer width="100%" height="80%">
                    <AreaChart data={intensityData}>
                      <defs>
                        <linearGradient id="glowPeach" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#EAB2A0" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#EAB2A0" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="intensity" stroke="#EAB2A0" strokeWidth={5} fill="url(#glowPeach)" animationDuration={2000} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="w-full lg:w-80 flex flex-col items-center">
                  <div className="relative w-56 h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={attentionData}
                          innerRadius={70}
                          outerRadius={95}
                          paddingAngle={10}
                          dataKey="value"
                          stroke="none"
                        >
                          {attentionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                      <Sparkles className="text-[#EAB2A0] w-8 h-8 mx-auto mb-1 opacity-50" />
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Aura</span>
                    </div>
                  </div>
                  <div className="mt-8 space-y-3 w-full max-w-[240px]">
                     {attentionData.map(item => (
                       <div key={item.name} className="flex justify-between items-center text-sm">
                         <span className="text-white/60 font-medium">{item.name}</span>
                         <span className="font-black" style={{ color: item.color }}>{item.value}%</span>
                       </div>
                     ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Secondary Modules Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <LibraryScout />
          
          <div className="grid grid-cols-1 gap-6">
            <GlassCard title="Behavior Score" subtitle="Borrowing Capacity" className="flex flex-col justify-center items-center py-10">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <div className="absolute inset-0 border-[16px] border-white/5 rounded-full" />
                <div className="absolute inset-0 border-[16px] border-t-[#EAB2A0] border-l-[#EAB2A0] border-r-transparent border-b-transparent rounded-full rotate-[45deg] shadow-[0_0_25px_rgba(234,178,160,0.3)]" />
                <div className="text-center z-10">
                  <p className="text-6xl font-black text-white">92</p>
                  <p className="text-[10px] text-white/50 uppercase tracking-[0.3em] font-black">Excellent Status</p>
                </div>
              </div>
              
              <div className="w-full max-w-sm mt-10 space-y-4">
                <div>
                  <div className="flex justify-between text-[10px] font-black text-white/40 uppercase mb-3 tracking-widest">
                    <span>Active Usage</span>
                    <span className="text-[#EAB2A0]">9 / 12 Artifacts</span>
                  </div>
                  <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#A76F6F] to-[#EAB2A0] shadow-[0_0_10px_rgba(234,178,160,0.5)]" style={{ width: '75%' }} />
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="bg-[#EAB2A0]/5 border-[#EAB2A0]/20 flex items-center justify-center py-10">
              <div className="flex items-center gap-8">
                <div className="relative">
                  <div className="w-20 h-20 rounded-[2rem] bg-[#EAB2A0] flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform duration-500 shadow-2xl shadow-[#EAB2A0]/30">
                    <Flame className="text-[#2D4356] w-10 h-10 fill-[#2D4356]" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white text-[#2D4356] text-xs font-black flex items-center justify-center shadow-lg">
                    12
                  </div>
                </div>
                <div>
                  <h4 className="text-3xl font-black text-white tracking-tight">12 Day Blaze</h4>
                  <p className="text-sm text-white/50 font-medium">Global Ranking: Top 2%</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Tertiary Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard title="Mood Sync" subtitle="Vibe Matching" className="p-8">
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { label: 'Hyper', color: 'rgba(234,178,160,0.4)', icon: Zap },
              { label: 'Zen', color: 'rgba(67,91,102,0.4)', icon: Sparkles },
              { label: 'Lost', color: 'rgba(167,111,111,0.4)', icon: Star }
            ].map(mood => (
              <button 
                key={mood.label} 
                className="group relative h-24 rounded-3xl flex flex-col items-center justify-center transition-all overflow-hidden border border-white/5"
              >
                <div className="absolute inset-0 opacity-20 group-hover:opacity-100 transition-opacity" style={{ background: mood.color, filter: 'blur(25px)' }} />
                <mood.icon className="w-6 h-6 mb-2 relative z-10 text-white group-hover:scale-125 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/60 relative z-10">{mood.label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-[2rem] bg-[#435B66]/20 border border-white/5 flex gap-5 hover:border-[#EAB2A0]/30 cursor-pointer group transition-all">
              <div className="w-16 h-24 bg-white/5 rounded-2xl overflow-hidden shadow-xl shadow-black/30 flex-shrink-0">
                <img src="https://picsum.photos/seed/m1/200/300" alt="Book" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex flex-col justify-center">
                <h5 className="font-black text-white text-base mb-1 line-clamp-1">The Midnight Library</h5>
                <p className="text-xs text-white/40 mb-3">Matt Haig</p>
                <div className="flex items-center gap-1">
                   <div className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-[9px] font-black border border-cyan-500/20 tracking-widest uppercase">98% Match</div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="lg:col-span-2">
          <GlassCard title="Knowledge Artifacts" subtitle="Journey Log" accent="rose" className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all flex flex-col justify-between group">
                <div>
                  <Quote className="text-[#A76F6F] w-10 h-10 mb-6 opacity-40 group-hover:scale-110 transition-transform" />
                  <p className="text-base italic text-white/80 leading-relaxed mb-8">
                    "Happiness can be found, even in the darkest of times, if one only remembers to turn on the light."
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                   <div className="w-8 h-8 rounded-xl bg-[#A76F6F]/20 border border-[#A76F6F]/30" />
                   <span className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em]">Albus Dumbledore</span>
                </div>
              </div>

              <div className="p-8 rounded-[2.5rem] bg-[#435B66]/20 border border-white/5 flex flex-col group justify-center">
                 <div className="flex justify-between items-start mb-6">
                   <BookMarked className="text-[#EAB2A0] w-8 h-8 opacity-50" />
                   <div className="text-[9px] text-[#EAB2A0] font-black px-3 py-1.5 rounded-full bg-[#EAB2A0]/10 border border-[#EAB2A0]/20 tracking-widest uppercase">Core Concept</div>
                 </div>
                 <h6 className="font-black text-2xl text-white mb-3 uppercase tracking-tight">The Lindy Effect</h6>
                 <p className="text-sm text-white/50 leading-relaxed mb-4">
                   Applied mental models to selection: choosing timeless classics over transient trends.
                 </p>
              </div>
            </div>
            
            <button className="w-full mt-8 py-5 rounded-[2rem] bg-white/5 border border-white/10 text-xs font-black uppercase tracking-[0.3em] text-white hover:bg-white/10 hover:text-[#EAB2A0] transition-all shadow-lg">
              Launch Interactive Mind Map
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
