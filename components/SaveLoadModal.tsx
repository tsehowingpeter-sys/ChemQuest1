
import React, { useState, useEffect } from 'react';
import { GameState } from '../types';

interface SaveLoadModalProps {
  isOpen: boolean;
  mode: 'save' | 'load';
  onClose: () => void;
  gameState?: GameState; // Current state to save
  onLoad?: (state: GameState) => void; // Callback when loading
}

interface SaveSlot {
  id: number;
  isEmpty: boolean;
  summary?: string;
  timestamp?: string;
  data?: GameState;
}

const SaveLoadModal: React.FC<SaveLoadModalProps> = ({ isOpen, mode, onClose, gameState, onLoad }) => {
  const [slots, setSlots] = useState<SaveSlot[]>([]);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadSlots();
      setNotification(null);
    }
  }, [isOpen]);

  const loadSlots = () => {
    const loadedSlots: SaveSlot[] = [];
    for (let i = 1; i <= 3; i++) {
      const key = `chemquest_save_${i}`;
      const savedStr = localStorage.getItem(key);
      if (savedStr) {
        try {
          const parsed = JSON.parse(savedStr);
          const date = new Date(parsed.timestamp || Date.now());
          loadedSlots.push({
            id: i,
            isEmpty: false,
            summary: parsed.summary || 'Unknown Progress',
            timestamp: date.toLocaleString(),
            data: parsed.gameState
          });
        } catch (e) {
          loadedSlots.push({ id: i, isEmpty: true });
        }
      } else {
        loadedSlots.push({ id: i, isEmpty: true });
      }
    }
    setSlots(loadedSlots);
  };

  const handleSlotClick = (slot: SaveSlot) => {
    if (mode === 'save') {
      if (gameState) {
        if (!slot.isEmpty) {
            if (!window.confirm(`Overwrite Save Slot ${slot.id}? Previous progress will be lost.`)) {
                return;
            }
        }

        // Save Logic
        let modeLabel = 'Quick Play';
        if (gameState.mode === 'mistake_review') modeLabel = 'Mistake Review';
        else if (gameState.mode === 'all') modeLabel = 'Full Quiz';
        else if (gameState.mode === 'challenge') modeLabel = 'Challenge';
        else if (gameState.mode === 'continue') modeLabel = 'Continue';

        const summary = `${modeLabel} - Q${gameState.currentQuestionIndex + 1}/${gameState.activeQuestionIds.length} - Score: ${gameState.score}`;
        const saveData = {
          gameState: gameState,
          timestamp: Date.now(),
          summary: summary
        };
        localStorage.setItem(`chemquest_save_${slot.id}`, JSON.stringify(saveData));
        loadSlots(); // Refresh UI
        setNotification({ message: `Progress successfully saved to Slot ${slot.id}!`, type: 'success' });
        
        // Auto close after short delay if desired, or let user close
        // setTimeout(onClose, 1500); 
      }
    } else {
      // Load Logic
      if (!slot.isEmpty && slot.data && onLoad) {
        onLoad(slot.data);
        onClose();
      }
    }
  };

  const handleDelete = (e: React.MouseEvent, slotId: number) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this save?")) {
        localStorage.removeItem(`chemquest_save_${slotId}`);
        loadSlots();
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="relative bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700 overflow-hidden transform transition-all animate-in zoom-in-95 duration-200">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              {mode === 'save' ? (
                <><span className="mr-2">💾</span> Save Progress</>
              ) : (
                <><span className="mr-2">📂</span> Load Game</>
              )}
            </h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {notification && (
            <div className={`mb-4 p-3 rounded-xl flex items-center ${notification.type === 'success' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-red-500/20 text-red-300'}`}>
               <span className="mr-2 text-xl">{notification.type === 'success' ? '✅' : '⚠️'}</span>
               {notification.message}
            </div>
          )}

          <div className="space-y-3">
            {slots.map((slot) => (
              <div 
                key={slot.id}
                onClick={() => handleSlotClick(slot)}
                className={`
                  relative group p-4 rounded-xl border-2 transition-all cursor-pointer
                  ${slot.isEmpty 
                    ? (mode === 'load' ? 'border-slate-700 bg-slate-800/50 opacity-50 cursor-not-allowed' : 'border-slate-700 border-dashed hover:border-slate-500 hover:bg-slate-700/50') 
                    : 'border-slate-600 bg-slate-700 hover:border-blue-500 hover:bg-slate-600 shadow-md'}
                `}
              >
                <div className="flex justify-between items-start">
                   <div>
                      <h3 className="font-bold text-slate-200 mb-1">Slot {slot.id}</h3>
                      {slot.isEmpty ? (
                        <p className="text-slate-500 text-sm">Empty Slot</p>
                      ) : (
                        <div>
                           <p className="text-white font-medium text-sm">{slot.summary}</p>
                           <p className="text-slate-400 text-xs mt-1">{slot.timestamp}</p>
                        </div>
                      )}
                   </div>
                   {!slot.isEmpty && (
                     <button 
                        onClick={(e) => handleDelete(e, slot.id)}
                        className="text-slate-500 hover:text-red-400 p-1 hover:bg-slate-800 rounded transition-colors z-10"
                        title="Delete Save"
                     >
                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                     </button>
                   )}
                </div>
                
                {/* Hover Effect Overlay for Action */}
                {!slot.isEmpty && mode === 'load' && (
                   <div className="absolute inset-0 flex items-center justify-center bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none">
                      <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">Load This Game</span>
                   </div>
                )}
                {mode === 'save' && (
                   <div className="absolute inset-0 flex items-center justify-center bg-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none">
                      <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        {slot.isEmpty ? 'Save to Slot' : 'Overwrite Slot'}
                      </span>
                   </div>
                )}
              </div>
            ))}
          </div>
          
          {mode === 'save' && (
             <p className="text-center text-slate-500 text-xs mt-4">Select a slot to save your progress.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SaveLoadModal;