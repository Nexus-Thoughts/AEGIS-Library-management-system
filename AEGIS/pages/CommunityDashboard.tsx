
import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { Users, Trophy, GraduationCap, Github, ArrowUpRight, Heart, Share2, Sparkles, Map } from 'lucide-react';

export const CommunityDashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-left-6 duration-1000">
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Peer Reading Circles - Floating Bubble Grid */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center justify-between mb-2 px-2">
             <h2 className="text-3xl font-black text-white tracking-tight">Reading Circles</h2>
             <button className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-[#EAB2A0]/20 hover:text-[#EAB2A0] transition-all">Explore Hub</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Quantum Minds', count: 124, topic: 'Theoretical Physics', color: '#EAB2A0' },
              { name: 'The Stoic Den', count: 89, topic: 'Philosophy', color: '#A76F6F' },
              { name: 'Mars colony', count: 210, topic: 'Future History', color: '#06b6d4' }
            ].map(circle => (
              <GlassCard key={circle.name} className="relative group overflow-hidden">
                {/* Floating Aura Background */}
                <div className="absolute -top-10 -right-10 w-32 h-32 blur-[40px] opacity-10 group-hover:opacity-30 transition-opacity rounded-full" style={{ background: circle.color }} />
                
                <div className="flex items-center gap-5 relative z-10">
                  <div className="w-16 h-16 rounded-[2rem] flex items-center justify-center border border-white/10 shadow-lg" style={{ backgroundColor: `${circle.color}15` }}>
                     <Users className="w-8 h-8" style={{ color: circle.color }} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-black text-white group-hover:text-[#EAB2A0] transition-colors">{circle.name}</h4>
                    <p className="text-xs font-medium text-white/40 uppercase tracking-widest mt-1">{circle.topic}</p>
                    <div className="flex items-center gap-3 mt-4">
                       <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">{circle.count} Members</span>
                       <div className="w-1 h-1 rounded-full bg-white/20" />
                       <div className="flex -space-x-2">
                         {[1,2,3].map(i => <img key={i} src={`https://picsum.photos/seed/u${i+20}/30/30`} className="w-5 h-5 rounded-full border border-[#2D4356] bg-white/10" />)}
                       </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
            <GlassCard className="border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-8 bg-transparent hover:bg-white/5 transition-all cursor-pointer group">
               <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#EAB2A0]/20 transition-all mb-3">
                 <span className="text-2xl font-light text-white/40 group-hover:text-[#EAB2A0]">+</span>
               </div>
               <span className="text-[10px] font-black text-white/30 group-hover:text-[#EAB2A0] uppercase tracking-widest">Found a Circle</span>
            </GlassCard>
          </div>

          {/* Reading Challenges & Bookathons */}
          <GlassCard className="bg-gradient-to-br from-[#A76F6F]/30 via-transparent to-transparent border-[#A76F6F]/40" title="The Grand Bookathon" subtitle="Limited Time Event">
            <div className="flex flex-col md:flex-row gap-8 items-center mt-4">
               <div className="relative">
                 <div className="w-32 h-32 rounded-[3rem] bg-gradient-to-tr from-[#A76F6F] to-[#EAB2A0] flex items-center justify-center shadow-2xl shadow-[#EAB2A0]/20 animate-[spin_20s_linear_infinite]">
                    <Trophy className="w-14 h-14 text-[#2D4356] -rotate-[45deg]" />
                 </div>
                 <div className="absolute top-0 right-0 px-3 py-1 bg-white rounded-full text-[#2D4356] text-[10px] font-black shadow-lg">HOT</div>
               </div>
               <div className="flex-1 text-center md:text-left">
                  <h3 className="text-3xl font-black text-white mb-2 leading-tight">Sci-Fi Sprint 2024</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6">Read 1,200 pages from the selected "AI Evolution" collection to unlock the 'Neural Architect' badge.</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                     <div className="text-center">
                       <p className="text-xl font-black text-[#EAB2A0]">4.2k</p>
                       <p className="text-[9px] text-white/30 uppercase tracking-widest">Racers</p>
                     </div>
                     <div className="w-px h-8 bg-white/10 mx-2" />
                     <div className="text-center">
                       <p className="text-xl font-black text-[#A76F6F]">3d 12h</p>
                       <p className="text-[9px] text-white/30 uppercase tracking-widest">Remaining</p>
                     </div>
                     <button className="ml-auto px-10 py-3 rounded-2xl bg-[#EAB2A0] text-[#2D4356] font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#EAB2A0]/20">
                       ENTER ARENA
                     </button>
                  </div>
               </div>
            </div>
          </GlassCard>
        </div>

        {/* Community Sidebar */}
        <div className="w-full xl:w-96 space-y-6">
          {/* Influence-Score Profile System */}
          <GlassCard title="Influence Meta" accent="peach" className="text-center">
            <div className="relative inline-flex items-center justify-center p-8 mt-4">
               {/* Glowing Reputation Rings */}
               <div className="absolute inset-0 rounded-full border-4 border-white/5" />
               <div className="absolute inset-0 rounded-full border-4 border-[#EAB2A0] border-t-transparent border-l-transparent rotate-[120deg] shadow-[0_0_20px_rgba(234,178,160,0.4)]" />
               <div className="relative z-10 flex flex-col items-center">
                  <span className="text-6xl font-black text-white tracking-tighter">82</span>
                  <span className="text-[10px] font-bold text-[#EAB2A0] uppercase tracking-[0.3em]">Knowledge Tier</span>
               </div>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-3">
               <div className="p-4 rounded-3xl bg-white/5 border border-white/5 hover:border-[#EAB2A0]/30 transition-all text-left">
                  <Share2 className="w-4 h-4 text-[#EAB2A0] mb-2" />
                  <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest">Bibliosphere Reach</p>
                  <p className="text-lg font-black">12.4k</p>
               </div>
               <div className="p-4 rounded-3xl bg-white/5 border border-white/5 hover:border-[#A76F6F]/30 transition-all text-left">
                  <Heart className="w-4 h-4 text-[#A76F6F] mb-2" />
                  <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest">Echo Score</p>
                  <p className="text-lg font-black">482</p>
               </div>
            </div>
            <p className="text-[10px] text-white/30 mt-6 italic">“Your review of 'Sapiens' influenced 14 borrowings this week.”</p>
          </GlassCard>

          {/* Mentor-Guided Reading Paths (Roadmap) */}
          <GlassCard title="Mastery Paths" subtitle="Curated Learning Roadmaps">
             <div className="space-y-6 mt-6 relative pl-4">
                {/* Roadmap line */}
                <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-[#EAB2A0] via-[#A76F6F] to-transparent opacity-30" />
                
                {[
                  { title: 'The Architect Path', level: 'Phase 1', color: '#EAB2A0', status: 'In Progress' },
                  { title: 'Neural Ethics', level: 'Phase 2', color: '#435B66', status: 'Locked' },
                  { title: 'Cosmic Order', level: 'Phase 3', color: '#435B66', status: 'Locked' }
                ].map((step, i) => (
                  <div key={i} className="relative flex items-center gap-4 group cursor-pointer">
                    <div className={`w-3 h-3 rounded-full relative z-10 transition-transform group-hover:scale-150 ${step.status === 'In Progress' ? 'bg-[#EAB2A0] shadow-[0_0_10px_#EAB2A0]' : 'bg-white/20'}`} />
                    <div className="flex-1 p-3 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                       <h6 className="text-xs font-black text-white uppercase tracking-tight">{step.title}</h6>
                       <div className="flex justify-between items-center mt-1">
                          <span className="text-[9px] text-white/40 uppercase font-bold">{step.level}</span>
                          <span className={`text-[9px] font-black uppercase ${step.status === 'In Progress' ? 'text-[#EAB2A0]' : 'text-white/20'}`}>{step.status}</span>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
             <button className="w-full mt-8 py-3 rounded-2xl bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all">View All Tracks</button>
          </GlassCard>

          {/* Collaborative Book Annotation Viewer */}
          <GlassCard title="Annotation Feed" subtitle="Knowledge Layer 0">
             <div className="space-y-4 mt-4">
                {[1,2].map(i => (
                  <div key={i} className="p-4 rounded-3xl bg-[#435B66]/20 border border-white/5 group hover:border-[#EAB2A0]/30 transition-all">
                     <div className="flex items-center gap-2 mb-3">
                        <img src={`https://picsum.photos/seed/a${i+50}/30/30`} className="w-5 h-5 rounded-full" />
                        <span className="text-[10px] font-black text-[#EAB2A0] uppercase tracking-widest">@neo_reader</span>
                        <span className="text-[9px] text-white/20 ml-auto">2m ago</span>
                     </div>
                     <p className="text-xs text-white/70 italic leading-relaxed mb-3">"The intersection of biology and algorithm in this chapter is exactly what Phase 1 was predicting..."</p>
                     <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <div className="flex gap-3">
                           <div className="flex items-center gap-1 text-[9px] font-bold text-white/30 hover:text-[#A76F6F] cursor-pointer">
                              <Heart className="w-3 h-3" /> 12
                           </div>
                           <div className="flex items-center gap-1 text-[9px] font-bold text-white/30 hover:text-cyan-400 cursor-pointer">
                              <Github className="w-3 h-3" /> Fork
                           </div>
                        </div>
                        <span className="text-[8px] font-mono text-white/20 tracking-tighter">SIG: 0x82...1f</span>
                     </div>
                  </div>
                ))}
             </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
