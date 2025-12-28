
import React, { useEffect, useState } from 'react';
import { LeaderboardEntry } from '../types';
import Avatar from './Avatar';

interface LeaderboardViewProps {
  onBack: () => void;
}

const LeaderboardView: React.FC<LeaderboardViewProps> = ({ onBack }) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('chemquest_leaderboard');
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse leaderboard", e);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center p-4">
      <div className="w-full max-w-2xl mt-8">
         <div className="flex items-center justify-between mb-8">
            <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-stone-500 hover:text-stone-800">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h1 className="text-3xl font-black text-emerald-800 tracking-tight">Cactus Champions 🏆</h1>
            <div className="w-12"></div> 
         </div>

         <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border-4 border-white">
            {entries.length === 0 ? (
               <div className="text-center py-12 text-stone-400">
                  <div className="text-6xl mb-4">🌵</div>
                  <p className="font-bold">No scores yet!</p>
                  <p className="text-sm">Complete a quiz to be the first.</p>
               </div>
            ) : (
               <div className="space-y-4">
                  {entries.map((entry, idx) => (
                     <div key={idx} className="flex items-center bg-stone-50 p-3 rounded-2xl border border-stone-100">
                        <div className={`
                           w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm mr-3
                           ${idx === 0 ? 'bg-amber-300 text-amber-800' : idx === 1 ? 'bg-stone-300 text-stone-700' : idx === 2 ? 'bg-orange-200 text-orange-800' : 'bg-stone-200 text-stone-500'}
                        `}>
                           {idx + 1}
                        </div>
                        
                        {entry.avatar && (
                           <Avatar config={entry.avatar} size={40} className="mr-3 border-2 border-white shadow-sm" />
                        )}

                        <div className="flex-grow">
                           <div className="font-bold text-stone-800 text-base">{entry.name}</div>
                           <div className="text-[10px] text-stone-400 font-semibold">{entry.date} • {entry.mode === 'mistake_review' ? 'Review' : 'Quiz'}</div>
                        </div>
                        <div className="text-right">
                           <div className="font-black text-xl text-emerald-600">{entry.score}</div>
                           <div className="text-[10px] text-emerald-400 font-bold uppercase">Points</div>
                        </div>
                     </div>
                  ))}
               </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default LeaderboardView;
