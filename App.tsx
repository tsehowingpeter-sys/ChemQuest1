
import React, { useState, useEffect } from 'react';
import { planetEarthQuestions } from './data/questions/planetEarth';
import { microscopicWorld1Questions } from './data/questions/microscopicWorld1';
import { metalsQuestions } from './data/questions/metals';
import { acidsAndBasesQuestions } from './data/questions/acidsAndBases';
import { GameState, Question, LeaderboardEntry, UserProfile, AvatarConfig } from './types';
import { MISSIONS } from './data/gameContent';
import TopicCard from './components/TopicCard';
import GameView from './components/GameView';
import ResultView from './components/ResultView';
import SaveLoadModal from './components/SaveLoadModal';
import TopicSelection from './components/TopicSelection';
import LeaderboardView from './components/LeaderboardView';
import RecapView from './components/RecapView';
import ProfileView from './components/ProfileView';
import ShopView from './components/ShopView';
import MissionsView from './components/MissionsView';
import SynthesisLab from './components/SynthesisLab';
import AnimeSplash from './components/AnimeSplash';
import Avatar from './components/Avatar';
import { AnimatePresence } from 'framer-motion';

const DEFAULT_AVATAR: AvatarConfig = {
  skinColor: 'skin_default',
  hatId: 'hat_none',
  faceId: 'face_smile',
  shirtId: 'shirt_default',
  accessoryId: 'acc_none'
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Chemist',
  currency: 0,
  totalScore: 0,
  avatar: DEFAULT_AVATAR,
  inventory: ['skin_default', 'hat_none', 'face_smile', 'shirt_default', 'acc_none'],
  dailyProgress: {
    date: new Date().toLocaleDateString(),
    questionsAnswered: 0,
    login: false,
    correctStreak: 0
  },
  missionsCompleted: [],
  topicProgress: {}
};

const DUMMY_LEADERBOARD: LeaderboardEntry[] = [
  { name: "ChemMaster", score: 850, date: "12/10/2023", mode: "challenge", avatar: { ...DEFAULT_AVATAR, skinColor: 'skin_dark', hatId: 'hat_crown', faceId: 'face_cool' } },
  { name: "ReactionQueen", score: 720, date: "14/10/2023", mode: "normal", avatar: { ...DEFAULT_AVATAR, skinColor: 'skin_pale', hatId: 'hat_beanie', accessoryId: 'acc_flask' } },
  { name: "Isotope_99", score: 640, date: "15/10/2023", mode: "all", avatar: { ...DEFAULT_AVATAR, shirtId: 'shirt_lab', faceId: 'face_nerd' } },
  { name: "NobleGas", score: 500, date: "16/10/2023", mode: "normal", avatar: { ...DEFAULT_AVATAR, skinColor: 'skin_green', faceId: 'face_mask' } },
  { name: "Au_Gold", score: 420, date: "16/10/2023", mode: "normal", avatar: { ...DEFAULT_AVATAR, accessoryId: 'acc_medal' } },
];

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    view: 'splash',
    mode: 'normal',
    currentQuestionIndex: 0,
    score: 0,
    streak: 0,
    answers: {},
    selectedOption: null,
    isAnswered: false,
    activeQuestionIds: [],
    startTime: 0,
    elapsedTime: 0,
    tags: [],
    filterTopics: []
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [currentSessionQuestions, setCurrentSessionQuestions] = useState<Question[]>([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const [activeModule, setActiveModule] = useState<string | undefined>(undefined);
  const [hasAutosave, setHasAutosave] = useState(false);
  const [topicSelectionMode, setTopicSelectionMode] = useState<'normal' | 'challenge'>('normal');

  const getAllQuestions = () => {
    return [
      ...planetEarthQuestions, 
      ...microscopicWorld1Questions, 
      ...metalsQuestions,
      ...acidsAndBasesQuestions
    ];
  };

  // Load Profile on Mount and Seed Leaderboard
  useEffect(() => {
    const savedProfile = localStorage.getItem('chemquest_profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        // Daily Reset Logic
        const today = new Date().toLocaleDateString();
        if (parsed.dailyProgress.date !== today) {
          parsed.dailyProgress = {
            date: today,
            questionsAnswered: 0,
            login: true,
            correctStreak: 0
          };
          parsed.missionsCompleted = parsed.missionsCompleted.filter((id: string) => !id.startsWith('daily_')); 
        }
        setUserProfile(parsed);
      } catch (e) {
        console.error("Profile load failed", e);
      }
    } else {
      // First login today
      setUserProfile(prev => ({
        ...prev,
        dailyProgress: { ...prev.dailyProgress, login: true }
      }));
    }

    // Seed Leaderboard if empty
    const leaderboard = localStorage.getItem('chemquest_leaderboard');
    if (!leaderboard) {
      localStorage.setItem('chemquest_leaderboard', JSON.stringify(DUMMY_LEADERBOARD));
    }
  }, []);

  // Save Profile Effect
  useEffect(() => {
    localStorage.setItem('chemquest_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Check for autosave on mount
  useEffect(() => {
    const autosave = localStorage.getItem('chemquest_autosave');
    if (autosave) {
      setHasAutosave(true);
    }
  }, []);

  // Autosave whenever gameState changes (only if playing)
  useEffect(() => {
    if (gameState.view === 'playing') {
      localStorage.setItem('chemquest_autosave', JSON.stringify({
        gameState,
        timestamp: Date.now()
      }));
      setHasAutosave(true);
    } else if (gameState.view === 'result') {
      localStorage.removeItem('chemquest_autosave');
      setHasAutosave(false);
    }
  }, [gameState]);

  const openSaveModal = () => setShowSaveModal(true);
  const openLoadModal = () => setShowLoadModal(true);

  const handleLoadGame = (loadedState: GameState) => {
    const allQs = getAllQuestions();
    setCurrentSessionQuestions(allQs);
    setGameState(loadedState);
    setShowLoadModal(false);
  };

  const handleResumeAutosave = () => {
    const autosaveStr = localStorage.getItem('chemquest_autosave');
    if (autosaveStr) {
      try {
        const parsed = JSON.parse(autosaveStr);
        handleLoadGame(parsed.gameState);
      } catch (e) {
        console.error("Failed to load autosave", e);
      }
    }
  };

  const handleTopicSelectionStart = (selectedTopics: string[], mode: 'normal' | 'all' | 'continue' | 'challenge') => {
    const limit = mode === 'normal' ? 10 : undefined; 
    handleStart(mode, selectedTopics, limit);
  };

  const handleOpenRecap = (moduleName: string) => {
     setActiveModule(moduleName);
     setGameState(prev => ({ ...prev, view: 'recap' }));
  };

  const isHardQuestion = (q: Question): boolean => {
    return !!q.isChallenge;
  };

  const handleStart = (mode: 'normal' | 'mistake_review' | 'challenge' | 'all' | 'continue' = 'normal', newFilterTopics?: string[], limit?: number) => {
    let activeTopics: string[] = [];
    if (newFilterTopics !== undefined) {
       activeTopics = newFilterTopics;
    } else if (mode !== 'mistake_review') {
       activeTopics = gameState.filterTopics;
    }

    let pool: Question[] = [];
    if (activeTopics.length === 0) {
       pool = getAllQuestions();
    } else {
       pool = getAllQuestions().filter(q => activeTopics.includes(q.topic));
    }

    if (mode === 'challenge') {
      pool = pool.filter(isHardQuestion);
      if (pool.length === 0) {
         alert("No challenge questions found for the selected topics.");
         return;
      }
    }

    let activeIds: number[] = [];
    if (mode === 'mistake_review') {
      pool = getAllQuestions(); 
      activeIds = pool.map(q => q.id).filter(id => gameState.answers[id] === false);
      if (activeIds.length === 0) {
           alert("No mistakes found to review! Great job!");
           return;
      }
    } else if (mode === 'continue') {
      activeIds = pool
        .filter(q => !gameState.answers.hasOwnProperty(q.id))
        .map(q => q.id)
        .sort(() => 0.5 - Math.random());
      
      if (activeIds.length === 0) {
        alert("You have completed all questions in the selected topics!");
        return;
      }
    } else {
      if (limit && limit > 0 && limit < pool.length) {
         const shuffled = [...pool].sort(() => 0.5 - Math.random());
         activeIds = shuffled.slice(0, limit).map(q => q.id);
      } else {
         const shuffled = [...pool].sort(() => 0.5 - Math.random());
         activeIds = shuffled.map(q => q.id);
      }
    }

    if (activeIds.length === 0) {
       alert("No questions available for this selection.");
       return;
    }

    const newAnswers = { ...gameState.answers };
    if (mode !== 'continue') {
        activeIds.forEach(id => {
          delete newAnswers[id];
        });
    }

    setCurrentSessionQuestions(getAllQuestions()); 
    setGameState(prev => ({
      ...prev,
      view: 'playing',
      mode: mode,
      currentQuestionIndex: 0,
      score: mode === 'continue' ? prev.score : 0, 
      streak: 0,
      answers: newAnswers,
      selectedOption: null,
      isAnswered: false,
      activeQuestionIds: activeIds,
      startTime: Date.now(),
      elapsedTime: 0,
      filterTopics: activeTopics
    }));
  };

  const handleOptionSelect = (index: number) => {
    if (gameState.isAnswered) return;

    const currentQId = gameState.activeQuestionIds[gameState.currentQuestionIndex];
    const currentQ = currentSessionQuestions.find(q => q.id === currentQId);
    if (!currentQ) return;

    const isCorrect = index === currentQ.correctIndex;
    let newScore = gameState.score;
    let newStreak = gameState.streak;

    if (isCorrect) {
      newScore += 10 + Math.min(gameState.streak * 2, 10);
      newStreak += 1;
    } else {
      newStreak = 0;
    }

    // Update Game State
    setGameState(prev => ({
      ...prev,
      selectedOption: index,
      isAnswered: true,
      score: newScore,
      streak: newStreak,
      answers: {
        ...prev.answers,
        [currentQ.id]: isCorrect
      }
    }));

    // Update User Profile (Progress tracking)
    setUserProfile(prev => ({
      ...prev,
      totalScore: prev.totalScore + (isCorrect ? 10 : 0),
      currency: prev.currency + (isCorrect ? 2 : 0), // Earn 2 Atoms per correct answer
      dailyProgress: {
        ...prev.dailyProgress,
        questionsAnswered: prev.dailyProgress.questionsAnswered + 1,
        correctStreak: isCorrect ? prev.dailyProgress.correctStreak + 1 : 0
      }
    }));
  };

  const handleClaimMission = (missionId: string) => {
    const mission = MISSIONS.find(m => m.id === missionId);
    if (mission && !userProfile.missionsCompleted.includes(missionId)) {
      if (mission.condition(userProfile, gameState)) {
        setUserProfile(prev => ({
          ...prev,
          currency: prev.currency + mission.reward,
          missionsCompleted: [...prev.missionsCompleted, missionId]
        }));
        alert(`Mission Completed! +${mission.reward} Atoms`);
      }
    }
  };

  const handleNext = () => {
    if (gameState.currentQuestionIndex + 1 >= gameState.activeQuestionIds.length) {
      setGameState(prev => ({ ...prev, view: 'result' }));
    } else {
      const nextIndex = gameState.currentQuestionIndex + 1;
      const nextQId = gameState.activeQuestionIds[nextIndex];
      const isNextAnswered = gameState.answers.hasOwnProperty(nextQId);

      setGameState(prev => ({
        ...prev,
        currentQuestionIndex: nextIndex,
        selectedOption: null,
        isAnswered: isNextAnswered, 
      }));
    }
  };

  const handlePrev = () => {
    if (gameState.currentQuestionIndex > 0) {
      const prevIndex = gameState.currentQuestionIndex - 1;
      const prevQId = gameState.activeQuestionIds[prevIndex];
      const isPrevAnswered = gameState.answers.hasOwnProperty(prevQId);

      setGameState(prev => ({
        ...prev,
        currentQuestionIndex: prevIndex,
        selectedOption: null, 
        isAnswered: isPrevAnswered
      }));
    }
  };

  const handleSkip = () => {
    setGameState(prev => {
      const currentId = prev.activeQuestionIds[prev.currentQuestionIndex];
      const remainingIds = prev.activeQuestionIds.filter((_, i) => i !== prev.currentQuestionIndex);
      const newActiveIds = [...remainingIds, currentId];
      
      return {
        ...prev,
        activeQuestionIds: newActiveIds,
        currentQuestionIndex: prev.currentQuestionIndex >= newActiveIds.length ? 0 : prev.currentQuestionIndex,
        selectedOption: null,
        isAnswered: false
      };
    });
  };

  const handleToggleTag = () => {
    const currentQId = gameState.activeQuestionIds[gameState.currentQuestionIndex];
    setGameState(prev => {
       const newTags = prev.tags.includes(currentQId) 
          ? prev.tags.filter(id => id !== currentQId)
          : [...prev.tags, currentQId];
       return { ...prev, tags: newTags };
    });
  }

  const handleUpdateTimer = (time: number) => {
     setGameState(prev => ({...prev, elapsedTime: time}));
  }

  const returnToMenu = () => {
    setGameState(prev => ({ ...prev, view: 'menu', selectedOption: null, isAnswered: false }));
    setActiveModule(undefined);
  };

  const currentQ = currentSessionQuestions.find(q => q.id === gameState.activeQuestionIds[gameState.currentQuestionIndex]);
  const totalQuestionsCount = getAllQuestions().length;

  // --- Views ---

  if (gameState.view === 'splash') {
    return <AnimeSplash onFinish={() => setGameState(prev => ({ ...prev, view: 'menu' }))} />;
  }

  if (gameState.view === 'lab' || gameState.view === 'image_edit') {
    return <SynthesisLab onBack={returnToMenu} />;
  }

  if (gameState.view === 'profile') {
    return (
      <ProfileView 
        userProfile={userProfile} 
        onUpdateProfile={setUserProfile} 
        onBack={returnToMenu} 
      />
    );
  }

  if (gameState.view === 'shop') {
    return (
      <ShopView 
        userProfile={userProfile} 
        onUpdateProfile={setUserProfile} 
        onBack={returnToMenu} 
      />
    );
  }

  if (gameState.view === 'missions') {
    return (
      <MissionsView 
        userProfile={userProfile} 
        onClaim={handleClaimMission} 
        onBack={returnToMenu} 
      />
    );
  }

  if (gameState.view === 'menu') {
    return (
      <div className="min-h-screen w-full bg-amber-50 relative overflow-x-hidden overflow-y-auto">
        <div className="fixed inset-0 pointer-events-none opacity-10">
           <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 100 L100 100 L100 80 Q 50 120 0 80 Z" fill="#fef3c7" />
           </svg>
        </div>

        <div className="relative z-10 min-h-screen flex flex-col items-center">
            {/* Top Bar with Profile Summary */}
            <div className="w-full max-w-5xl px-4 pt-4 flex justify-between items-center">
               <div 
                 className="flex items-center bg-white/90 backdrop-blur rounded-full p-1 pr-4 shadow-sm cursor-pointer hover:scale-105 transition-transform border-2 border-stone-100"
                 onClick={() => setGameState(prev => ({...prev, view: 'profile'}))}
               >
                  <Avatar config={userProfile.avatar} size={40} className="border-2 border-white" />
                  <div className="ml-2">
                     <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Level 1</p>
                     <p className="text-sm font-black text-stone-800 leading-none">{userProfile.name}</p>
                  </div>
               </div>
               
               <div 
                 className="flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm font-bold text-sm text-amber-600 cursor-pointer hover:bg-white transition-colors border-2 border-stone-100"
                 onClick={() => setGameState(prev => ({...prev, view: 'shop'}))}
               >
                  <span>⚛️</span> {userProfile.currency}
               </div>
            </div>

            <div className="w-full max-w-5xl flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-center p-4 py-8 flex-grow">
              
              <div className="flex-1 flex flex-col justify-center text-left space-y-6 md:space-y-8 w-full">
                <div className="flex flex-col items-start">
                  <div className="bg-white/80 backdrop-blur border-4 border-emerald-400 px-4 py-1.5 rounded-2xl text-emerald-600 font-black text-sm mb-4 shadow-lg italic">
                    SCIENCE ADVENTURE! 冒険!
                  </div>
                  <h1 className="text-5xl md:text-7xl font-black text-emerald-900 tracking-tighter leading-tight drop-shadow-sm flex items-center gap-4 italic">
                    Chem<span className="text-emerald-500 underline decoration-8 decoration-amber-400">Quest</span>
                    <span className="text-4xl animate-bounce">🌵</span>
                  </h1>
                  <h2 className="text-2xl md:text-3xl text-stone-500 font-black mt-2 flex items-center gap-3">
                    <span className="w-12 h-3 bg-amber-400 rounded-full"></span>
                    Power Up Your Brain!
                  </h2>
                </div>
                
                <p className="text-stone-600 text-lg leading-relaxed max-w-lg font-bold">
                  Welcome to the desert of wisdom! Drill past paper questions, water your brain-cactus, and survive the HKDSE heat.
                </p>

                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/70 backdrop-blur-md border-4 border-emerald-400 p-4 rounded-3xl flex items-center space-x-3 shadow-xl transform hover:-rotate-2 transition-transform">
                     <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600 border-2 border-emerald-400"><span className="text-2xl">🧪</span></div>
                     <div>
                        <div className="text-xs text-emerald-600 uppercase font-black tracking-wider">Unlocked</div>
                        <div className="text-emerald-900 font-black text-xl">{totalQuestionsCount} Qs</div>
                     </div>
                   </div>
                   <div className="bg-white/70 backdrop-blur-md border-4 border-amber-400 p-4 rounded-3xl flex items-center space-x-3 shadow-xl transform hover:rotate-2 transition-transform">
                     <div className="bg-amber-100 p-3 rounded-2xl text-amber-600 border-2 border-amber-400"><span className="text-2xl">⭐</span></div>
                     <div>
                        <div className="text-xs text-amber-600 uppercase font-black tracking-wider">Score</div>
                        <div className="text-amber-900 font-black text-xl">{gameState.score} pts</div>
                     </div>
                   </div>
                </div>
              </div>

              <div className="flex-1 w-full max-w-md flex flex-col space-y-6">
                {/* Main Menu Cards */}
                <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border-4 border-stone-800 shadow-[8px_8px_0_#292524] p-6 flex flex-col space-y-3">
                   <h3 className="text-lg text-emerald-800 font-black uppercase tracking-widest mb-2 flex items-center italic">
                    <span className="mr-2">📚</span> Missions & Lab
                   </h3>
                   <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setGameState(prev => ({ ...prev, view: 'lab' }))}
                      className="bg-purple-100 border-4 border-purple-400 rounded-3xl p-4 text-center group hover:bg-purple-200 transition-all shadow-md active:translate-y-1"
                    >
                      <span className="text-3xl block mb-1 group-hover:scale-110 transition-transform">🔮</span>
                      <span className="font-black text-purple-900 text-xs uppercase tracking-tighter">Synthesis Lab</span>
                    </button>
                    <button 
                      onClick={() => setGameState(prev => ({ ...prev, view: 'missions' }))}
                      className="bg-orange-100 border-4 border-orange-400 rounded-3xl p-4 text-center group hover:bg-orange-200 transition-all shadow-md active:translate-y-1"
                    >
                      <span className="text-3xl block mb-1 group-hover:scale-110 transition-transform">🎯</span>
                      <span className="font-black text-orange-900 text-xs uppercase tracking-tighter">Bounty Board</span>
                    </button>
                   </div>
                   
                   <hr className="border-2 border-stone-100 my-2" />
                   
                   <TopicCard 
                     title="Topic 1: Planet Earth" 
                     subtitle="Atmosphere, Ocean, Rocks" 
                     onClick={() => {
                       setTopicSelectionMode('normal');
                       setActiveModule("Topic 1: Planet Earth");
                       setGameState(prev => ({ ...prev, view: 'topic_selection' }));
                     }} 
                     color="emerald" 
                     icon={<span>🌏</span>} 
                   />
                   <TopicCard 
                     title="Topic 2: Microscopic World I" 
                     subtitle="Atoms, Bonding, Structure" 
                     onClick={() => {
                        setTopicSelectionMode('normal');
                        setActiveModule("Topic 2: Microscopic World I");
                        setGameState(prev => ({ ...prev, view: 'topic_selection' }));
                     }} 
                     color="emerald" 
                     icon={<span>🔬</span>} 
                   />
                   <TopicCard 
                     title="Topic 3: Metals" 
                     subtitle="Reactivity, Extraction" 
                     onClick={() => {
                        setTopicSelectionMode('normal');
                        setActiveModule("Topic 3: Metals");
                        setGameState(prev => ({ ...prev, view: 'topic_selection' }));
                     }} 
                     color="emerald" 
                     icon={<span>🔩</span>} 
                     disabled={metalsQuestions.length === 0}
                   />
                </div>

                <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border-4 border-stone-800 shadow-[8px_8px_0_#292524] p-6 flex flex-col space-y-3">
                  <h3 className="text-lg text-amber-800 font-black uppercase tracking-widest mb-2 flex items-center italic">
                    <span className="mr-2">⚡</span> Quick Drill
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-3">
                       <TopicCard 
                          title="RANDOM 10" 
                          subtitle="MIX DRILL" 
                          onClick={() => handleStart('normal', [], 10)} 
                          color="blue"
                          icon={<span>🎲</span>}
                        />
                       <TopicCard 
                          title="CHALLENGE" 
                          subtitle="ELITE LEVEL" 
                          onClick={() => {
                            setTopicSelectionMode('challenge');
                            setActiveModule(undefined);
                            setGameState(prev => ({ ...prev, view: 'topic_selection' }));
                          }} 
                          color="indigo"
                          icon={<span>🔥</span>}
                        />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                     <TopicCard 
                      title="RANKING" 
                      subtitle="LEGENDS" 
                      onClick={() => setGameState(prev => ({ ...prev, view: 'leaderboard' }))}
                      color="slate"
                      icon={<span>🏆</span>}
                      titleClassName="text-sm md:text-base"
                    />
                    {hasAutosave ? (
                      <TopicCard 
                        title="CONTINUE" 
                        subtitle="RESUME" 
                        onClick={handleResumeAutosave} 
                        color="slate"
                        icon={<span>▶️</span>}
                      />
                    ) : (
                        <TopicCard 
                          title="SHOP" 
                          subtitle="UPGRADE" 
                          onClick={() => setGameState(prev => ({ ...prev, view: 'shop' }))} 
                          color="indigo"
                          icon={<span>🛍️</span>}
                        />
                    )}
                  </div>
                </div>
              </div>
            </div>
        </div>

        <SaveLoadModal 
          isOpen={showLoadModal} 
          mode="load" 
          onClose={() => setShowLoadModal(false)} 
          onLoad={handleLoadGame} 
        />
      </div>
    );
  }

  if (gameState.view === 'leaderboard') {
    return <LeaderboardView onBack={returnToMenu} />;
  }

  if (gameState.view === 'recap') {
    return (
      <RecapView 
        activeModule={activeModule} 
        onBack={() => setGameState(prev => ({ ...prev, view: 'topic_selection' }))} 
      />
    );
  }

  if (gameState.view === 'topic_selection') {
    return (
      <TopicSelection 
         questions={getAllQuestions()}
         onBack={returnToMenu}
         onStart={handleTopicSelectionStart}
         completedQuestionIds={Object.keys(gameState.answers).map(Number)}
         activeModule={activeModule}
         onOpenRecap={() => handleOpenRecap(activeModule || "")}
         mode={topicSelectionMode}
      />
    );
  }

  if (gameState.view === 'result') {
    return <ResultView gameState={gameState} questions={currentSessionQuestions} onRestart={(mode) => handleStart(mode, [], mode === 'normal' ? 10 : undefined)} onReturnToMenu={returnToMenu} userProfile={userProfile} />;
  }

  return (
    <>
      <GameView 
        gameState={gameState}
        currentQ={currentQ}
        questions={currentSessionQuestions}
        onOptionSelect={handleOptionSelect}
        onNext={handleNext}
        onPrev={handlePrev}
        onSkip={handleSkip}
        onReturnToMenu={returnToMenu}
        onSave={openSaveModal}
        onToggleTag={handleToggleTag}
        onUpdateTimer={handleUpdateTimer}
      />
      <SaveLoadModal 
        isOpen={showSaveModal} 
        mode="save" 
        onClose={() => setShowSaveModal(false)} 
        gameState={gameState} 
      />
    </>
  );
};

export default App;
