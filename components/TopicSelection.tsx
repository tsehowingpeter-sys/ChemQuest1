

import React, { useState } from 'react';
import { Question } from '../types';

interface TopicSelectionProps {
  questions: Question[];
  onStart: (selectedTopics: string[], mode: 'normal' | 'all' | 'continue' | 'challenge') => void;
  onBack: () => void;
  completedQuestionIds: number[];
  activeModule?: string;
  onOpenRecap: () => void;
  mode?: 'normal' | 'challenge';
}

const TOPIC_GROUPS = [
  {
    title: "Topic 1: Planet Earth",
    color: "text-emerald-600",
    bgColor: "bg-emerald-500",
    subtopics: ["Safety", "The Atmosphere", "The Ocean", "Rocks and Minerals"]
  },
  {
    title: "Topic 2: Microscopic World I",
    color: "text-teal-600",
    bgColor: "bg-teal-500",
    subtopics: ["Atomic Structure", "Chemical Bonding", "Structures and Properties of Substances"]
  },
  {
    title: "Topic 3: Metals",
    color: "text-amber-600",
    bgColor: "bg-amber-500",
    subtopics: [
      "Occurrence and Extraction of Metals", 
      "Reactivity of Metals", 
      "Reacting Masses", 
      "Corrosion of Metals and their Protection"
    ]
  },
  {
    title: "Topic 4: Acids and Bases",
    color: "text-rose-600",
    bgColor: "bg-rose-500",
    subtopics: [
      "Introduction to Acids and Alkalis",
      "Qualitative Analysis",
      "Concentrated Acids and Alkalis",
      "Drying and Collecting Gases",
      "Concentration of Solutions",
      "Indicators and pH",
      "Strength of Acids and Alkalis",
      "Salts and Neutralisation",
      "Volumetric Analysis"
    ]
  }
];

const TopicSelection: React.FC<TopicSelectionProps> = ({ questions, onStart, onBack, completedQuestionIds, activeModule, onOpenRecap, mode = 'normal' }) => {
  const topicCounts = questions.reduce((acc, q) => {
    // If in challenge mode, only count challenge questions
    if (mode === 'challenge' && !q.isChallenge) return acc;
    
    acc[q.topic] = (acc[q.topic] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const [selected, setSelected] = useState<string[]>([]);

  const visibleGroups = activeModule 
    ? TOPIC_GROUPS.filter(g => g.title === activeModule)
    : TOPIC_GROUPS;

  const toggleTopic = (topic: string) => {
    setSelected(prev => 
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const toggleGroup = (groupSubtopics: string[]) => {
    const validSubtopics = groupSubtopics.filter(t => (topicCounts[t] || 0) > 0);
    if (validSubtopics.length === 0) return;

    const allSelected = validSubtopics.every(t => selected.includes(t));
    
    if (allSelected) {
        setSelected(prev => prev.filter(t => !validSubtopics.includes(t)));
    } else {
        const toAdd = validSubtopics.filter(t => !selected.includes(t));
        setSelected(prev => [...prev, ...toAdd]);
    }
  };

  const handleSelectAll = () => {
    const validTopicsInView = visibleGroups.flatMap(g => g.subtopics).filter(t => (topicCounts[t] || 0) > 0);
    const allSelected = validTopicsInView.every(t => selected.includes(t));
    
    if (allSelected) setSelected([]);
    else setSelected(validTopicsInView);
  };

  const totalSelectedQs = questions.filter(q => selected.includes(q.topic) && (mode !== 'challenge' || q.isChallenge)).length;
  const completedSet = new Set(completedQuestionIds);
  
  // Count how many questions in selected topics are NOT yet completed (only relevant for normal mode generally)
  const remainingSelectedQs = questions.filter(q => selected.includes(q.topic) && !completedSet.has(q.id) && (mode !== 'challenge' || q.isChallenge)).length;

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-[2.5rem] border-4 border-white shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className={`p-6 md:p-8 border-b border-stone-100 z-10 flex justify-between items-center ${mode === 'challenge' ? 'bg-indigo-50' : 'bg-white'}`}>
           <div>
              <h2 className={`text-3xl font-extrabold mb-1 ${mode === 'challenge' ? 'text-indigo-900' : 'text-stone-800'}`}>
                {activeModule ? activeModule : (mode === 'challenge' ? "Challenge Mode" : "Select Topics")}
              </h2>
              <p className="text-stone-500 font-medium">
                {mode === 'challenge' ? "Select topics for hard questions." : "Select subtopics to practice."}
              </p>
           </div>
           <button onClick={onBack} className="p-3 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-stone-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
           </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 custom-scrollbar bg-stone-50">
           <div className="flex justify-between items-center mb-6">
              {activeModule && mode !== 'challenge' && (
                <button 
                  onClick={onOpenRecap}
                  className="bg-amber-100 hover:bg-amber-200 text-amber-800 px-4 py-2 rounded-xl font-bold text-sm transition-colors flex items-center shadow-sm"
                >
                  <span className="mr-2">📖</span> Quick Notes
                </button>
              )}
              <button onClick={handleSelectAll} className="text-sm font-bold text-emerald-600 hover:text-emerald-500 transition-colors ml-auto">
                Select All
              </button>
           </div>
           
           <div className="space-y-8">
              {visibleGroups.map((group) => {
                 const validSubtopics = group.subtopics.filter(t => (topicCounts[t] || 0) > 0);
                 const isGroupAllSelected = validSubtopics.length > 0 && validSubtopics.every(t => selected.includes(t));
                 
                 // If in challenge mode and a group has no challenge questions, don't hide it, just show 0 count or empty state inside
                 if (mode === 'challenge' && validSubtopics.length === 0) return null; 

                 return (
                <div key={group.title}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                        <div className={`w-2 h-8 rounded-full mr-3 ${group.bgColor}`}></div>
                        <h3 className={`text-xl font-black ${group.color}`}>{group.title}</h3>
                    </div>
                    {validSubtopics.length > 0 && (
                        <button 
                            onClick={() => toggleGroup(group.subtopics)}
                            className="text-xs font-bold uppercase tracking-wider text-stone-400 hover:text-stone-600 transition-colors bg-white px-3 py-1.5 rounded-lg border border-stone-200"
                        >
                            {isGroupAllSelected ? 'Deselect Group' : 'Select Group'}
                        </button>
                    )}
                  </div>
                  
                  {validSubtopics.length === 0 ? (
                      <div className="p-8 text-center text-stone-400 italic border-2 border-dashed border-stone-200 rounded-2xl bg-white">
                        {mode === 'challenge' ? "No challenge questions available." : "No questions available for this module yet."}
                      </div>
                  ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {group.subtopics.map(topic => {
                        const count = topicCounts[topic] || 0;
                        if (count === 0 && mode !== 'challenge') return null; // In normal mode, hide empty topics. In challenge mode, count is already filtered.
                        if (count === 0 && mode === 'challenge') return null; 

                        const isSelected = selected.includes(topic);
                        
                        // For progress bar
                        let progressPercent = 0;
                        let completedCount = 0;
                        if (mode !== 'challenge') {
                            const questionsInSubtopic = questions.filter(q => q.topic === topic);
                            completedCount = questionsInSubtopic.filter(q => completedSet.has(q.id)).length;
                            progressPercent = (completedCount / count) * 100;
                        }

                        return (
                            <button 
                              key={topic}
                              onClick={() => toggleTopic(topic)}
                              className={`
                                text-left w-full p-4 rounded-2xl border-2 transition-all duration-200 flex flex-col group relative overflow-hidden shadow-sm
                                ${isSelected 
                                    ? (mode === 'challenge' ? `bg-indigo-50 border-indigo-400` : `bg-emerald-50 border-emerald-400`)
                                    : 'bg-white border-white hover:border-stone-200'}
                              `}
                            >
                                <div className="flex items-center w-full mb-3">
                                    <div className={`
                                        w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors flex-shrink-0 mr-3
                                        ${isSelected 
                                            ? (mode === 'challenge' ? 'bg-indigo-400 border-indigo-400 text-white' : 'bg-emerald-400 border-emerald-400 text-white')
                                            : 'border-stone-300 bg-stone-50 text-transparent group-hover:border-stone-400'}
                                    `}>
                                       ✓
                                    </div>
                                    <span className={`font-bold text-lg leading-tight ${isSelected ? (mode === 'challenge' ? 'text-indigo-900' : 'text-emerald-900') : 'text-stone-600'}`}>
                                        {topic}
                                    </span>
                                </div>
                                
                                <div className="w-full mt-auto">
                                   <div className="flex justify-between text-xs mb-1.5 font-bold">
                                      <span className="text-stone-400">{mode === 'challenge' ? 'Challenge Qs' : 'Progress'}</span>
                                      <span className="text-stone-500">
                                          {mode === 'challenge' ? `${count} Qs` : `${completedCount} / ${count}`}
                                      </span>
                                   </div>
                                   {mode !== 'challenge' && (
                                       <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                                          <div 
                                            className={`h-full transition-all duration-500 rounded-full ${completedCount === count ? 'bg-emerald-400' : 'bg-amber-400'}`} 
                                            style={{ width: `${progressPercent}%` }}
                                          ></div>
                                       </div>
                                   )}
                                </div>
                            </button>
                        );
                      })}
                  </div>
                  )}
                </div>
              )})}
           </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 md:p-6 border-t border-stone-100 bg-white">
           <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center text-stone-500 text-sm font-bold">
                 <span>{selected.length === 0 ? 'Select a topic' : `${totalSelectedQs} Questions`}</span>
                 {remainingSelectedQs > 0 && selected.length > 0 && mode !== 'challenge' && (
                    <span className="text-orange-500">{remainingSelectedQs} Unanswered</span>
                 )}
              </div>
              
              {mode === 'challenge' ? (
                  <div className="w-full">
                     <button 
                       disabled={selected.length === 0}
                       onClick={() => onStart(selected, 'challenge')}
                       className="w-full py-3 px-2 rounded-2xl font-black text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-200 transform active:scale-95 flex justify-center items-center gap-2"
                     >
                        <span>🔥</span> Start Challenge
                     </button>
                  </div>
              ) : (
                  <div className="grid grid-cols-3 gap-2 md:gap-3 w-full">
                     <button 
                       disabled={selected.length === 0}
                       onClick={() => onStart(selected, 'normal')}
                       className="py-3 px-2 rounded-2xl font-black text-xs md:text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-stone-100 hover:bg-stone-200 text-stone-600"
                     >
                        Quick 10
                     </button>
                     
                     <button 
                       disabled={selected.length === 0 || remainingSelectedQs === 0}
                       onClick={() => onStart(selected, 'continue')}
                       className="py-3 px-2 rounded-2xl font-black text-xs md:text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-blue-100 hover:bg-blue-200 text-blue-800"
                     >
                        Continue
                     </button>

                     <button 
                       disabled={selected.length === 0}
                       onClick={() => onStart(selected, 'all')}
                       className="py-3 px-2 rounded-2xl font-black text-xs md:text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-200 transform active:scale-95"
                     >
                        Start Quiz
                     </button>
                  </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default TopicSelection;
