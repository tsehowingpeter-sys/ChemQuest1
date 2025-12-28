
import React, { useState } from 'react';
import { GameState, Question, LeaderboardEntry, UserProfile } from '../types';

interface ResultViewProps {
  gameState: GameState;
  questions: Question[]; 
  onRestart: (mode: GameState['mode']) => void;
  onReturnToMenu: () => void;
  userProfile: UserProfile;
}

const ResultView: React.FC<ResultViewProps> = ({ gameState, questions, onRestart, onReturnToMenu, userProfile }) => {
  const [expandedMistake, setExpandedMistake] = useState<number | null>(null);
  const [playerName, setPlayerName] = useState("");
  const [scoreSaved, setScoreSaved] = useState(false);

  const totalPlayed = gameState.activeQuestionIds.length;
  const correctCount = gameState.activeQuestionIds.filter(id => gameState.answers[id] === true).length;
  const percentage = totalPlayed > 0 ? Math.round((correctCount / totalPlayed) * 100) : 0;
  
  const wrongIds = gameState.activeQuestionIds.filter(id => gameState.answers[id] !== true);
  const wrongQuestions = questions.filter(q => wrongIds.includes(q.id));

  // --- Topic Analysis ---
  const topicStats: { [key: string]: { total: number, correct: number } } = {};
  gameState.activeQuestionIds.forEach(id => {
    const q = questions.find(question => question.id === id);
    if (q) {
      if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, correct: 0 };
      topicStats[q.topic].total++;
      if (gameState.answers[id] === true) topicStats[q.topic].correct++;
    }
  });

  const sortedTopics = Object.entries(topicStats)
    .sort((a, b) => {
        const pctA = a[1].total > 0 ? a[1].correct / a[1].total : 0;
        const pctB = b[1].total > 0 ? b[1].correct / b[1].total : 0;
        return pctB - pctA; 
    });

  const handleSaveScore = () => {
    if (!playerName.trim()) return;
    
    const newEntry: LeaderboardEntry = {
      name: playerName.trim(),
      score: gameState.score,
      date: new Date().toLocaleDateString(),
      mode: gameState.mode,
      avatar: userProfile.avatar
    };

    const existingData = localStorage.getItem('chemquest_leaderboard');
    let leaderboard: LeaderboardEntry[] = existingData ? JSON.parse(existingData) : [];
    
    leaderboard.push(newEntry);
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10); // Keep top 10
    
    localStorage.setItem('chemquest_leaderboard', JSON.stringify(leaderboard));
    setScoreSaved(true);
  };

  return (
    <div className="min-h-screen bg-amber-50 flex items-start justify-center p-4 overflow-y-auto custom-scrollbar">
      <div className="max-w-2xl w-full flex flex-col gap-6 my-8">
        
        {/* Main Score Card */}
        <div className="bg-white rounded-[2.5rem] shadow-xl border-4 border-white p-8 text-center relative overflow-hidden">
          <div className="mb-6">
            <div className="inline-block p-6 rounded-full bg-emerald-50 mb-4 shadow-inner">
              <span className="text-7xl">{percentage >= 80 ? '🌵' : percentage >= 50 ? '🌱' : '🍂'}</span>
            </div>
            <h2 className="text-3xl font-black text-stone-800 mb-2">
              {gameState.mode === 'mistake_review' ? 'Review Finished!' : 'Quiz Complete!'}
            </h2>
            <p className="text-stone-500 font-medium">
              {percentage >= 90 ? "Spectacular! You're the sharpest cactus in the desert." : 
               percentage >= 50 ? "Good growth! Keep watering that brain." : 
               "Don't dry out! Try again to bloom."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-amber-50 p-4 rounded-3xl border border-amber-100">
              <p className="text-amber-600 text-xs uppercase tracking-wider font-extrabold">Total Score</p>
              <p className="text-3xl font-black text-amber-500 mt-1">{gameState.score}</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-3xl border border-emerald-100">
              <p className="text-emerald-600 text-xs uppercase tracking-wider font-extrabold">Accuracy</p>
              <p className={`text-3xl font-black mt-1 ${percentage >= 80 ? 'text-emerald-500' : percentage >= 50 ? 'text-teal-500' : 'text-orange-400'}`}>{percentage}%</p>
            </div>
          </div>

          {/* Save Score Section */}
          {!scoreSaved ? (
             <div className="bg-stone-50 p-4 rounded-2xl mb-6 border border-stone-200">
               <label className="block text-xs font-bold text-stone-400 uppercase mb-2">Save to Leaderboard</label>
               <div className="flex gap-2">
                 <input 
                   type="text" 
                   value={playerName}
                   onChange={(e) => setPlayerName(e.target.value)}
                   placeholder="Enter your name"
                   className="flex-grow p-3 rounded-xl border-2 border-stone-200 focus:border-emerald-400 outline-none font-bold text-stone-700 bg-white"
                   maxLength={12}
                 />
                 <button 
                    onClick={handleSaveScore}
                    disabled={!playerName.trim()}
                    className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 rounded-xl font-bold transition-colors"
                 >
                   Save
                 </button>
               </div>
             </div>
          ) : (
            <div className="bg-emerald-100 p-3 rounded-2xl mb-6 text-emerald-700 font-bold text-sm">
               ✓ Score Saved!
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button onClick={() => onRestart('normal')} className="w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-white font-black rounded-2xl transition-colors shadow-lg shadow-emerald-200">
              New Random 10
            </button>
            <button onClick={onReturnToMenu} className="w-full py-4 px-6 bg-stone-100 hover:bg-stone-200 text-stone-600 font-black rounded-2xl transition-colors">
              Return to Menu
            </button>
          </div>
        </div>

        {/* Topic Breakdown Section */}
        {sortedTopics.length > 0 && (
          <div className="bg-white/80 backdrop-blur rounded-[2rem] border-2 border-white p-6 shadow-lg">
             <h3 className="text-stone-800 font-black text-lg mb-4 flex items-center">
                <span className="bg-blue-100 text-blue-500 p-2 rounded-xl mr-3">📊</span>
                Topic Progress
             </h3>
             <div className="space-y-3">
               {sortedTopics.map(([topic, stats]) => {
                 const topicPct = Math.round((stats.correct / stats.total) * 100);
                 const barColor = topicPct >= 80 ? 'bg-emerald-400' : topicPct >= 50 ? 'bg-teal-400' : 'bg-orange-400';
                 
                 return (
                   <div key={topic} className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex flex-col">
                            <span className="text-stone-700 font-bold text-sm">{topic}</span>
                            <span className="text-[10px] text-stone-400 font-bold uppercase">
                                {stats.total} Qs
                            </span>
                        </div>
                        <span className="text-xs font-black text-stone-600">
                          {stats.correct}/{stats.total} ({topicPct}%)
                        </span>
                      </div>
                      <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${topicPct}%` }}></div>
                      </div>
                   </div>
                 );
               })}
             </div>
          </div>
        )}

        {/* Mistakes Review Section */}
        {wrongQuestions.length > 0 && (
          <div className="bg-white/80 backdrop-blur rounded-[2rem] border-2 border-white p-6 shadow-lg">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-stone-800 font-black text-lg flex items-center">
                    <span className="bg-red-100 text-red-500 p-2 rounded-xl mr-3">🥀</span>
                    Mistakes
                </h3>
                <button 
                  onClick={() => onRestart('mistake_review')}
                  className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-700 px-3 py-1.5 rounded-lg transition-colors font-bold"
                >
                  Review All
                </button>
             </div>
             
             <div className="space-y-2">
               {wrongQuestions.map((q) => {
                 const isExpanded = expandedMistake === q.id;
                 return (
                   <div key={q.id} className="bg-stone-50 rounded-2xl border border-stone-100 overflow-hidden transition-all">
                     <button 
                        onClick={() => setExpandedMistake(isExpanded ? null : q.id)}
                        className="w-full text-left p-4 flex justify-between items-center hover:bg-stone-100 transition-colors"
                     >
                        <div className="flex items-center space-x-3 overflow-hidden">
                           <span className="text-red-500 font-black text-xs bg-red-100 px-2 py-1 rounded-lg flex-shrink-0">Q{q.id}</span>
                           <span className="text-stone-600 text-sm truncate font-bold">{q.topic}</span>
                        </div>
                        <span className="text-stone-400 text-xs font-bold">Details ▼</span>
                     </button>
                     
                     {isExpanded && (
                       <div className="p-4 bg-white border-t border-stone-100 text-sm">
                          <p className="text-stone-800 mb-3 font-semibold leading-relaxed" dangerouslySetInnerHTML={{ __html: q.question }} />
                          <div className="mt-2 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                             <p className="text-xs text-emerald-600 uppercase font-bold mb-1">Correct Answer</p>
                             <p className="text-emerald-800 font-bold" dangerouslySetInnerHTML={{ __html: q.options[q.correctIndex] }} />
                          </div>
                          <div className="mt-3 text-stone-500 text-xs leading-relaxed">
                            <span className="font-bold text-stone-700">Explanation: </span>
                            <span dangerouslySetInnerHTML={{ __html: q.explanation }} />
                          </div>
                       </div>
                     )}
                   </div>
                 );
               })}
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ResultView;
