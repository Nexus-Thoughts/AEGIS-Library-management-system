
import React, { useState, useMemo } from 'react';
import { GlassCard } from '../components/GlassCard';
import { 
  TrendingUp, Users, Activity, Search, Plus, Archive, RotateCcw, UserCheck, 
  Cpu, Layers, ClipboardList, Settings, CheckCircle2, XCircle, Trash2,
  AlertCircle, RefreshCw, Bookmark, User as UserIcon, X, Calendar, MapPin, Edit3
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { INITIAL_BOOKS, INITIAL_COPIES, INITIAL_REQUESTS, INITIAL_STUDENTS, generateLibraryId } from '../lib/db';
import { Book, BookCopy, UserRequest, Transaction, UserProfile, Rule } from '../types';

type AdminTab = 'overview' | 'inventory' | 'circulation' | 'users' | 'requests' | 'policy';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [copies, setCopies] = useState<BookCopy[]>(INITIAL_COPIES);
  const [requests, setRequests] = useState<UserRequest[]>(INITIAL_REQUESTS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [members, setMembers] = useState<UserProfile[]>(INITIAL_STUDENTS);

  const navItems: { id: AdminTab; label: string; icon: any }[] = [
    { id: 'overview', label: 'Intelligence', icon: Activity },
    { id: 'inventory', label: 'Vault', icon: Layers },
    { id: 'circulation', label: 'Circulation', icon: RotateCcw },
    { id: 'users', label: 'Members', icon: Users },
    { id: 'requests', label: 'Queue', icon: ClipboardList },
    { id: 'policy', label: 'Neural Policy', icon: Cpu },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-6 duration-700">
      <div className="flex gap-2 p-1.5 rounded-2xl bg-[#435B66]/20 backdrop-blur-xl border border-white/5 overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap
              ${activeTab === item.id 
                ? 'bg-[#EAB2A0] text-[#2D4356] shadow-lg shadow-[#EAB2A0]/20' 
                : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'overview' && <OverviewTab copies={copies} />}
        {activeTab === 'inventory' && <InventoryTab books={books} copies={copies} setCopies={setCopies} setBooks={setBooks} transactions={transactions} />}
        {activeTab === 'circulation' && <CirculationTab copies={copies} setCopies={setCopies} transactions={transactions} setTransactions={setTransactions} books={books} />}
        {activeTab === 'users' && <UserInsightsTab transactions={transactions} members={members} setMembers={setMembers} />}
        {activeTab === 'requests' && <RequestQueueTab requests={requests} setRequests={setRequests} />}
        {activeTab === 'policy' && <PolicyTab />}
      </div>
    </div>
  );
};

// --- MODALS ---

const BookDetailModal = ({ copy, book, transactions, onClose }: { copy: BookCopy, book: Book, transactions: Transaction[], onClose: () => void }) => {
  const history = transactions.filter(t => t.bookCopyId === copy.id);
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#2D4356]/90 backdrop-blur-xl">
      <GlassCard className="w-full max-w-2xl p-8" accent="peach" hoverable={false}>
        <div className="flex justify-between items-start mb-8">
          <div className="flex gap-6">
            <div className="w-24 h-32 rounded-2xl overflow-hidden shadow-2xl shrink-0">
              <img src={book.cover} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">{book.title}</h2>
              <p className="text-[#EAB2A0] font-mono text-xs">{copy.id} • {copy.shelfLocation}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mt-4 border ${copy.status === 'available' ? 'border-green-500/30 text-green-400' : 'border-[#A76F6F]/30 text-[#A76F6F]'}`}>
                {copy.status}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-white/30 hover:text-white"><X /></button>
        </div>
        
        <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-4">Transaction History</h3>
        <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-2">
          {history.length > 0 ? history.map(h => (
            <div key={h.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
              <div>
                <p className="text-xs font-bold">{h.type.toUpperCase()}</p>
                <p className="text-[10px] text-white/40">Member: {h.userId}</p>
              </div>
              <p className="text-[10px] font-mono opacity-60">{h.timestamp.split('T')[0]}</p>
            </div>
          )) : (
            <div className="py-12 text-center opacity-20 font-black uppercase tracking-widest text-xs">No transaction records found in neural logs</div>
          )}
        </div>
      </GlassCard>
    </div>
  );
};

// --- TABS ---

const OverviewTab = ({ copies }: { copies: BookCopy[] }) => {
  const [shelfDetails, setShelfDetails] = useState(Array.from({length: 25}).map((_, i) => ({ id: i, label: `Rack ${Math.floor(i/5)}-${i%5}`, load: Math.random() * 100 })));
  const [editingShelf, setEditingShelf] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Circulation Flux', val: '84%', icon: TrendingUp, color: '#EAB2A0' },
          { label: 'Live Members', val: '2,482', icon: Users, color: '#A76F6F' },
          { label: 'Artifact Loss', val: '0.02%', icon: AlertCircle, color: '#06b6d4' },
          { label: 'Policy Uptime', val: '100%', icon: Cpu, color: '#fbbf24' }
        ].map(kpi => (
          <GlassCard key={kpi.label} hoverable={true}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.2em] mb-1">{kpi.label}</p>
                <h4 className="text-2xl font-black text-white">{kpi.val}</h4>
              </div>
              <kpi.icon className="w-5 h-5 opacity-40" style={{ color: kpi.color }} />
            </div>
          </GlassCard>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard title="Global Demand Forecast" subtitle="AI Prediction Matrix" className="lg:col-span-2" accent="peach">
          <div className="h-64 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { t: '08:00', v: 400 }, { t: '12:00', v: 1200 }, { t: '16:00', v: 900 }, { t: '20:00', v: 1500 }, { t: '00:00', v: 300 }
              ]}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EAB2A0" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#EAB2A0" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="#EAB2A0" fill="url(#g1)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard title="Shelf Density Map" subtitle="Physical Optimization Grid">
          <div className="grid grid-cols-5 gap-2 mt-6">
             {shelfDetails.map((shelf, i) => (
               <div 
                 key={i} 
                 onClick={() => setEditingShelf(i)}
                 title={`${shelf.label}: ${Math.round(shelf.load)}%`}
                 className={`aspect-square rounded-lg cursor-pointer transition-all duration-300 relative group ${shelf.load > 70 ? 'bg-[#EAB2A0]/80 shadow-[0_0_10px_#EAB2A0]' : shelf.load > 30 ? 'bg-[#435B66]/60' : 'bg-white/5'}`}
               >
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 rounded-lg">
                   <Edit3 className="w-3 h-3 text-white" />
                 </div>
               </div>
             ))}
          </div>
          {editingShelf !== null && (
            <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 animate-in fade-in zoom-in">
              <div className="flex justify-between items-center mb-3">
                <p className="text-[10px] font-black uppercase text-white/40">Edit {shelfDetails[editingShelf].label}</p>
                <button onClick={() => setEditingShelf(null)} className="text-white/20 hover:text-white"><X size={12} /></button>
              </div>
              <input 
                type="range" 
                value={shelfDetails[editingShelf].load}
                onChange={(e) => {
                  const newDetails = [...shelfDetails];
                  newDetails[editingShelf].load = parseInt(e.target.value);
                  setShelfDetails(newDetails);
                }}
                className="w-full accent-[#EAB2A0]"
              />
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
};

const InventoryTab = ({ books, copies, setCopies, setBooks, transactions }: any) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCopyId, setSelectedCopyId] = useState<string | null>(null);
  
  const filteredCopies = useMemo(() => {
    const s = searchTerm.toLowerCase();
    return copies.filter((c: any) => {
      const book = books.find((b: any) => b.id === c.bookId);
      return c.id.toLowerCase().includes(s) || (book?.title.toLowerCase().includes(s));
    });
  }, [searchTerm, copies, books]);

  const selectedArtifact = useMemo(() => {
    if (!selectedCopyId) return null;
    const copy = copies.find((c: any) => c.id === selectedCopyId);
    const book = books.find((b: any) => b.id === copy?.bookId);
    return { copy, book };
  }, [selectedCopyId, copies, books]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
          <input 
            placeholder="Search Vault Archive (6,000+ entries)..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-sm focus:border-[#EAB2A0]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#EAB2A0] text-[#2D4356] font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">
          <Plus className="w-4 h-4" /> New Artifact
        </button>
      </div>

      <GlassCard title="Vault Records" subtitle="Master Inventory List" noPadding={true}>
        <div className="overflow-x-auto custom-scrollbar max-h-[500px]">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-[10px] font-black text-white/30 uppercase tracking-[0.2em] sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4">Artifact / ID</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredCopies.map((copy: any) => {
                const book = books.find((b: any) => b.id === copy.bookId);
                return (
                  <tr key={copy.id} className="hover:bg-white/5 transition-colors group cursor-pointer" onClick={() => setSelectedCopyId(copy.id)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-14 bg-white/10 rounded-lg overflow-hidden shrink-0">
                          <img src={book?.cover} className="w-full h-full object-cover opacity-60" />
                        </div>
                        <div>
                          <p className="font-bold text-white group-hover:text-[#EAB2A0]">{book?.title}</p>
                          <p className="text-[10px] font-mono text-[#EAB2A0]/60">{copy.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[8px] font-black uppercase border
                        ${copy.status === 'available' ? 'text-green-400 border-green-500/30' : 'text-[#A76F6F] border-[#A76F6F]/30'}`}>
                        {copy.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-white/40">{copy.shelfLocation}</td>
                    <td className="px-6 py-4 text-right">
                       <button className="p-2 hover:bg-[#EAB2A0]/20 rounded-lg text-white/20 hover:text-[#EAB2A0]"><Settings size={14} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#2D4356]/95">
          <GlassCard className="w-full max-w-lg p-10" accent="peach">
             <div className="flex justify-between mb-8">
               <h2 className="text-3xl font-black">Register Artifact</h2>
               <button onClick={() => setIsAddModalOpen(false)}><X /></button>
             </div>
             <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
               <input placeholder="ISBN Number" className="w-full bg-white/5 border border-white/10 rounded-xl p-4" required />
               <input placeholder="Artifact Title" className="w-full bg-white/5 border border-white/10 rounded-xl p-4" required />
               <div className="grid grid-cols-2 gap-4">
                 <input placeholder="Shelf (e.g. S1-R2)" className="w-full bg-white/5 border border-white/10 rounded-xl p-4" />
                 <input placeholder="Copy Count" type="number" className="w-full bg-white/5 border border-white/10 rounded-xl p-4" />
               </div>
               <button className="w-full py-4 bg-[#EAB2A0] text-[#2D4356] font-black uppercase tracking-widest rounded-2xl mt-4">Inject into Vault</button>
             </form>
          </GlassCard>
        </div>
      )}

      {selectedArtifact && <BookDetailModal copy={selectedArtifact.copy} book={selectedArtifact.book} transactions={transactions} onClose={() => setSelectedCopyId(null)} />}
    </div>
  );
};

const CirculationTab = ({ copies, setCopies, transactions, setTransactions, books }: any) => {
  const [mode, setMode] = useState<'issue' | 'return'>('issue');
  const [userId, setUserId] = useState('');
  const [bookId, setBookId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  const handleExecute = async () => {
    if (!bookId || (mode === 'issue' && !userId)) return;
    setIsProcessing(true);
    setFeedback(null);
    await new Promise(r => setTimeout(r, 1200));

    if (mode === 'issue') {
      const copy = copies.find((c: any) => c.id === bookId);
      if (!copy || copy.status !== 'available') {
        setFeedback({ type: 'error', msg: 'Artifact locked or missing' });
      } else {
        const book = books.find((b: any) => b.id === copy.bookId);
        const newTx: Transaction = {
          id: `tx_${Date.now()}`,
          userId,
          bookCopyId: bookId,
          bookTitle: book?.title || 'Unknown Artifact',
          type: 'issue',
          timestamp: new Date().toISOString(),
          dueDate: new Date(Date.now() + 14*24*60*60*1000).toISOString(),
          status: 'active',
          handledBy: 'Admin'
        };
        setTransactions([newTx, ...transactions]);
        setCopies(copies.map((c: any) => c.id === bookId ? { ...c, status: 'issued', lastHandledBy: userId } : c));
        setFeedback({ type: 'success', msg: 'Handshake complete. Issued.' });
      }
    } else {
      const copy = copies.find((c: any) => c.id === bookId);
      if (!copy || copy.status !== 'issued') {
        setFeedback({ type: 'error', msg: 'Artifact is not currently in rotation' });
      } else {
        const book = books.find((b: any) => b.id === copy.bookId);
        const newTx: Transaction = {
          id: `tx_${Date.now()}`,
          userId: copy.lastHandledBy || 'Unknown',
          bookCopyId: bookId,
          bookTitle: book?.title || 'Unknown Artifact',
          type: 'return',
          timestamp: new Date().toISOString(),
          status: 'completed',
          handledBy: 'Admin'
        };
        setTransactions([newTx, ...transactions]);
        setCopies(copies.map((c: any) => c.id === bookId ? { ...c, status: 'available', lastHandledBy: undefined } : c));
        setFeedback({ type: 'success', msg: 'Artifact returned to Vault successfully' });
      }
    }
    setIsProcessing(false);
    setBookId('');
    setUserId('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <GlassCard title="Circulation Hub" subtitle="Artifact Logistics Engine" accent="peach">
        <div className="flex gap-2 p-1 bg-white/5 rounded-2xl mb-8">
           <button onClick={() => setMode('issue')} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'issue' ? 'bg-[#EAB2A0] text-[#2D4356]' : 'text-white/40 hover:text-white'}`}>Issue</button>
           <button onClick={() => setMode('return')} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'return' ? 'bg-[#A76F6F] text-white shadow-lg shadow-[#A76F6F]/20' : 'text-white/40 hover:text-white'}`}>Return</button>
        </div>

        <div className="space-y-5">
           {mode === 'issue' && (
             <div className="space-y-2">
               <label className="text-[9px] font-black text-white/30 uppercase tracking-widest pl-1">Target Member ID</label>
               <input value={userId} onChange={e => setUserId(e.target.value)} placeholder="LIB-2024-STU-..." className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:border-[#EAB2A0]" />
             </div>
           )}
           <div className="space-y-2">
             <label className="text-[9px] font-black text-white/30 uppercase tracking-widest pl-1">Accession ID (Artifact)</label>
             <input value={bookId} onChange={e => setBookId(e.target.value)} placeholder="ACC-XXXXX" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:border-[#EAB2A0]" />
           </div>

           {feedback && (
             <div className={`p-4 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in ${feedback.type === 'success' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                {feedback.type === 'success' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                <span className="text-[10px] font-black uppercase tracking-widest">{feedback.msg}</span>
             </div>
           )}

           <button 
             onClick={handleExecute} 
             disabled={isProcessing}
             className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2
               ${mode === 'issue' ? 'bg-[#EAB2A0] text-[#2D4356]' : 'bg-[#A76F6F] text-white'}`}
           >
             {isProcessing ? <RefreshCw className="animate-spin" /> : `Execute Neural ${mode.toUpperCase()}`}
           </button>
        </div>
      </GlassCard>

      <GlassCard title="Live Stream" subtitle="Global Transaction Ledger">
         <div className="space-y-4 max-h-[450px] overflow-y-auto custom-scrollbar pr-2">
           {transactions.length > 0 ? transactions.map((tx: Transaction) => (
             <div key={tx.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center group hover:bg-white/10 cursor-pointer">
                <div className="flex gap-4 items-center">
                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === 'issue' ? 'bg-[#EAB2A0]/20 text-[#EAB2A0]' : 'bg-green-500/20 text-green-400'}`}>
                      {tx.type === 'issue' ? <RotateCcw size={18} /> : <CheckCircle2 size={18} />}
                   </div>
                   <div>
                     <p className="text-sm font-bold truncate max-w-[140px]">{tx.bookTitle}</p>
                     <p className="text-[10px] text-white/40 uppercase font-black">{tx.userId}</p>
                   </div>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-mono opacity-40">{tx.timestamp.split('T')[0]}</p>
                  <p className="text-[8px] font-black uppercase text-cyan-400 mt-1">{tx.id}</p>
                </div>
             </div>
           )) : (
             <div className="py-24 text-center opacity-20 font-black uppercase tracking-widest">Circulation stream offline</div>
           )}
         </div>
      </GlassCard>
    </div>
  );
};

const UserInsightsTab = ({ transactions, members, setMembers }: { transactions: Transaction[], members: UserProfile[], setMembers: any }) => {
  const [searchId, setSearchId] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', dept: 'Quantum Engineering' });

  const foundUser = useMemo(() => {
    return members.find(m => m.libraryId?.toLowerCase().includes(searchId.toLowerCase()) || m.name.toLowerCase().includes(searchId.toLowerCase()));
  }, [searchId, members]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
          <input 
            placeholder="Search Members (2,200+ active records)..." 
            value={searchId}
            onChange={e => setSearchId(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-4 text-sm focus:border-[#EAB2A0]"
          />
        </div>
        <button onClick={() => setIsRegistering(true)} className="px-8 bg-[#EAB2A0] text-[#2D4356] font-black uppercase text-[10px] tracking-widest rounded-2xl hover:scale-105 transition-all">Enroll Member</button>
      </div>

      {foundUser ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4">
          <GlassCard title="Member Snapshot" subtitle="Neural Identity Record" accent="peach">
             <div className="flex flex-col items-center py-6">
                <div className="w-24 h-24 rounded-3xl bg-white/5 p-1 mb-6 border border-white/10">
                   <img src={`https://picsum.photos/seed/${foundUser.libraryId}/100/100`} className="w-full h-full object-cover rounded-2xl opacity-70" />
                </div>
                <h3 className="text-2xl font-black text-white">{foundUser.name}</h3>
                <p className="text-xs text-[#EAB2A0] font-black uppercase tracking-widest mb-6">{foundUser.libraryId}</p>
                <div className="w-full space-y-2">
                   <div className="flex justify-between p-3 rounded-xl bg-white/5 text-[9px] font-black uppercase tracking-widest">
                      <span className="text-white/40">Reliability</span>
                      <span className="text-green-400">{foundUser.reliabilityScore}%</span>
                   </div>
                   <div className="flex justify-between p-3 rounded-xl bg-white/5 text-[9px] font-black uppercase tracking-widest">
                      <span className="text-white/40">Status</span>
                      <span>{foundUser.status.toUpperCase()}</span>
                   </div>
                </div>
             </div>
          </GlassCard>
          <GlassCard title="Active Ledger" subtitle="Current Circulation" className="lg:col-span-2">
             <div className="space-y-4 mt-4">
                {transactions.filter(t => t.userId === foundUser.libraryId || t.userId === foundUser.username).map(t => (
                  <div key={t.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
                     <div>
                       <p className="text-xs font-bold text-white">{t.bookTitle}</p>
                       <p className="text-[10px] text-white/40 uppercase">{t.type} • {t.status}</p>
                     </div>
                     <p className="text-[10px] font-mono opacity-40">Due: {t.dueDate?.split('T')[0] || 'N/A'}</p>
                  </div>
                ))}
                {transactions.filter(t => t.userId === foundUser.libraryId || t.userId === foundUser.username).length === 0 && (
                   <div className="py-20 text-center opacity-10 font-black uppercase tracking-widest text-xs">No active transactions in neural space</div>
                )}
             </div>
          </GlassCard>
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center opacity-10">
          <UserIcon className="w-16 h-16 mb-4" />
          <p className="font-black uppercase tracking-[0.4em] text-xs">Awaiting Identity Context</p>
        </div>
      )}

      {isRegistering && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#2D4356]/95">
           <GlassCard className="w-full max-w-lg p-10" accent="peach">
              <div className="flex justify-between mb-8">
                 <h2 className="text-3xl font-black">Member Enrollment</h2>
                 <button onClick={() => setIsRegistering(false)}><X /></button>
              </div>
              <div className="space-y-6">
                 <input placeholder="Full Name" value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-4" />
                 <select value={newMember.dept} onChange={e => setNewMember({...newMember, dept: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white/60">
                    <option>Quantum Engineering</option>
                    <option>Neural Arts</option>
                    <option>Digital Philosophy</option>
                 </select>
                 <div className="p-4 rounded-xl bg-[#EAB2A0]/10 border border-[#EAB2A0]/20 text-center">
                    <p className="text-[10px] font-black text-[#EAB2A0] uppercase tracking-widest mb-1">Generated Neural ID</p>
                    <p className="text-2xl font-mono font-bold text-white">LIB-2024-STU-{Math.floor(10000 + Math.random() * 90000)}</p>
                 </div>
                 <button onClick={() => setIsRegistering(false)} className="w-full py-4 bg-[#EAB2A0] text-[#2D4356] font-black uppercase tracking-widest rounded-2xl mt-4">Confirm Enrollment</button>
              </div>
           </GlassCard>
        </div>
      )}
    </div>
  );
};

const RequestQueueTab = ({ requests, setRequests }: any) => {
  const resolve = (id: string, status: 'approved' | 'rejected') => {
    setRequests(requests.map((r: any) => r.id === id ? { ...r, status } : r));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <GlassCard title="Artifact Acquisition" subtitle="Live Feed (50+ Requests Pending)">
         <div className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
            {requests.filter((r: any) => r.type === 'book_acquisition' && r.status === 'pending').map((req: any) => (
              <div key={req.id} className="p-5 rounded-2xl bg-white/5 border border-white/10 animate-in slide-in-from-right-4">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <p className="text-sm font-bold text-white">{req.requestData.title}</p>
                     <p className="text-[10px] text-white/40 font-black uppercase">{req.id} • {req.priority.toUpperCase()} PRIORITY</p>
                   </div>
                   <span className="text-[10px] font-mono text-white/20">{req.timestamp.split('T')[0]}</span>
                 </div>
                 <div className="flex gap-2">
                   <button onClick={() => resolve(req.id, 'approved')} className="flex-1 py-2.5 rounded-xl bg-[#EAB2A0]/10 text-[#EAB2A0] text-[9px] font-black uppercase tracking-widest hover:bg-[#EAB2A0]/20">Approve</button>
                   <button onClick={() => resolve(req.id, 'rejected')} className="flex-1 py-2.5 rounded-xl bg-white/5 text-white/20 text-[9px] font-black uppercase tracking-widest hover:text-red-400">Reject</button>
                 </div>
              </div>
            ))}
         </div>
      </GlassCard>

      <GlassCard title="Enrollment Hub" subtitle="Identity Validation Stream">
         <div className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
            {requests.filter((r: any) => r.type === 'user_enrollment' && r.status === 'pending').map((req: any) => (
              <div key={req.id} className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between group">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5">
                     <UserCheck className="w-5 h-5 text-[#EAB2A0]" />
                   </div>
                   <div>
                     <p className="text-sm font-bold text-white">{req.requestData.name}</p>
                     <p className="text-[10px] text-white/40 uppercase font-black">{req.requestData.dept}</p>
                   </div>
                 </div>
                 <div className="flex gap-2">
                   <button onClick={() => resolve(req.id, 'approved')} className="p-2 rounded-lg bg-green-500/20 text-green-400"><CheckCircle2 size={16} /></button>
                   <button onClick={() => resolve(req.id, 'rejected')} className="p-2 rounded-lg bg-red-500/20 text-red-400"><XCircle size={16} /></button>
                 </div>
              </div>
            ))}
         </div>
      </GlassCard>
    </div>
  );
};

const PolicyTab = () => {
  const [rules, setRules] = useState<Rule[]>([
    { id: '1', condition: 'Demand > 300%', action: 'Restrict window: 2d', isActive: true },
    { id: '2', condition: 'Overdue > 5 items', action: 'Lock member account', isActive: true },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newRule, setNewRule] = useState({ condition: '', action: '' });

  const addRule = () => {
    if (newRule.condition && newRule.action) {
      setRules([...rules, { ...newRule, id: Date.now().toString(), isActive: true }]);
      setIsAdding(false);
      setNewRule({ condition: '', action: '' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
         <h2 className="text-2xl font-black">Neural Logic Controllers</h2>
         <button onClick={() => setIsAdding(true)} className="px-6 py-2 rounded-xl bg-[#EAB2A0] text-[#2D4356] font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">Add Logic Layer</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {rules.map(rule => (
           <GlassCard key={rule.id} accent={rule.isActive ? 'peach' : 'none'} className="relative group">
              <div className="flex justify-between items-start mb-6">
                 <Cpu className={`w-8 h-8 ${rule.isActive ? 'text-[#EAB2A0]' : 'text-white/10'}`} />
                 <div className="flex gap-2">
                    <button onClick={() => setRules(rules.filter(r => r.id !== rule.id))} className="p-2 text-white/20 hover:text-red-400"><Trash2 size={14} /></button>
                 </div>
              </div>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Condition Trigger</p>
              <p className="text-lg font-bold text-white mb-4 uppercase">{rule.condition}</p>
              <p className="text-[10px] font-black text-[#EAB2A0] uppercase tracking-widest mb-1">Neural Action</p>
              <p className="text-sm font-medium text-white/60">{rule.action}</p>
           </GlassCard>
         ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#2D4356]/95">
           <GlassCard className="w-full max-w-md p-10" accent="peach">
              <div className="flex justify-between mb-8">
                 <h2 className="text-3xl font-black">Logic Sculptor</h2>
                 <button onClick={() => setIsAdding(false)}><X /></button>
              </div>
              <div className="space-y-4">
                 <input placeholder="If: (Condition)" value={newRule.condition} onChange={e => setNewRule({...newRule, condition: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-4" />
                 <input placeholder="Then: (Action)" value={newRule.action} onChange={e => setNewRule({...newRule, action: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-4" />
                 <button onClick={addRule} className="w-full py-4 bg-[#EAB2A0] text-[#2D4356] font-black uppercase tracking-widest rounded-2xl mt-4 shadow-xl shadow-[#EAB2A0]/20">Deploy Logic Layer</button>
              </div>
           </GlassCard>
        </div>
      )}
    </div>
  );
};
