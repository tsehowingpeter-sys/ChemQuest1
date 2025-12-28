

import React from 'react';
import { UserProfile, Mission } from '../types';
import { MISSIONS } from '../data/gameContent';

interface MissionsViewProps {
  userProfile: UserProfile;
  onClaim: (missionId: string) => void;
  onBack: () => void;
}

const MissionCard: React.FC<{ mission: Mission, userProfile: UserProfile, onClaim: (id: string) => void }> = ({ mission, userProfile, onClaim }) => {
  const isCompleted = mission.condition(userProfile);
  const isClaimed = userProfile.missionsCompleted.includes(mission.id);
  
  // Calculate progress if possible (simple for now)
  let progress = 0;
  let currentVal = 0;
  if (mission.id === 'daily_10_qs') currentVal = userProfile.dailyProgress.questionsAnswered;
  if (mission.id === 'daily_streak_5') currentVal = userProfile.dailyProgress.correctStreak;
  if (mission.id === 'ach_rich') currentVal = userProfile.currency;
  if (mission.id === 'ach_score_500') currentVal = userProfile.totalScore;
  if (mission.id === 'daily_login') currentVal = userProfile.dailyProgress.login ? 1 : 0;

  if (mission.target) {
     progress = Math.min(100, (currentVal / mission.target) * 100);
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border-2 border-stone-100 mb-3 flex items-center justify-between">
       <div className="flex-1 mr-4">
          <h3 className="font-bold text-stone-800">{mission.title}</h3>
          <p className="text-xs text-stone-500 mb-2">{mission.description}</p>
          {mission.target && (
             <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
                <div className="bg-orange-400 h-full transition-all" style={{ width: `${progress}%` }}></div>
             </div>
          )}
       </div>
       <div className="flex flex-col items-end gap-2">
          <div className="bg-amber-50 text-amber-700 px-2 py-1 rounded-lg text-xs font-bold border border-amber-100">
             +{mission.reward} ⚛️
          </div>
          {isClaimed ? (
             <span className="text-emerald-500 font-bold text-sm">✓ Claimed</span>
          ) : (
             <button 
               disabled={!isCompleted}
               onClick={() => onClaim(mission.id)}
               className={`
                 px-4 py-1.5 rounded-xl font-bold text-xs transition-all
                 ${isCompleted 
                   ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md animate-pulse' 
                   : 'bg-stone-200 text-stone-400 cursor-not-allowed'}
               `}
             >
               Claim
             </button>
          )}
       </div>
    </div>
  );
};

const MissionsView: React.FC<MissionsViewProps> = ({ userProfile, onClaim, onBack }) => {
  
  const dailyMissions = MISSIONS.filter(m => m.type === 'daily');
  const achievementMissions = MISSIONS.filter(m => m.type === 'achievement');

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center p-4">
      <div className="w-full max-w-2xl mt-4">
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-orange-500 hover:text-orange-800">
             <span className="text-xl">🔙</span>
          </button>
          <h1 className="text-2xl font-black text-orange-900">Missions</h1>
          <div className="w-12"></div>
        </div>

        <div className="space-y-6">
           <div>
              <h2 className="text-lg font-black text-orange-800 mb-3 uppercase tracking-wider flex items-center">
                 <span className="mr-2">📅</span> Daily Missions
              </h2>
              {dailyMissions.map(m => <MissionCard key={m.id} mission={m} userProfile={userProfile} onClaim={onClaim} />)}
           </div>

           <div>
              <h2 className="text-lg font-black text-orange-800 mb-3 uppercase tracking-wider flex items-center">
                 <span className="mr-2">🏆</span> Achievements
              </h2>
              {achievementMissions.map(m => <MissionCard key={m.id} mission={m} userProfile={userProfile} onClaim={onClaim} />)}
           </div>
        </div>
      </div>
    </div>
  );
};

export default MissionsView;
