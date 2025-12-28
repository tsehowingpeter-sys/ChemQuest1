
import React, { useEffect, useState, useRef } from 'react';
import { GameState, Question } from '../types';
import DiagramContainer from './QuestionDiagrams';
import { motion, AnimatePresence } from 'framer-motion';
import ReportModal from './ReportModal';

interface GameViewProps {
  gameState: GameState;
  currentQ: Question | undefined;
  questions: Question[]; 
  onOptionSelect: (index: number) => void;
  onNext: () => void;
  onSkip: () => void;
  onPrev: () => void; 
  onReturnToMenu: () => void;
  onSave: () => void;
  onToggleTag: () => void;
  onUpdateTimer: (totalSeconds: number) => void;
}

const FormattedText: React.FC<{ text: string; className?: string }> = ({ text, className = "" }) => (
  <span className={`formatted-content ${className}`} dangerouslySetInnerHTML={{ __html: text }} />
);

// --- Draggable Calculator Component ---
const DraggableCalculator = ({ onClose }: { onClose: () => void }) => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  
  // Position State
  const [position, setPosition] = useState({ x: 20, y: window.innerHeight - 400 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        setPosition({
          x: e.clientX - dragStart.current.x,
          y: e.clientY - dragStart.current.y
        });
      }
    };
    const handleMouseUp = () => {
      isDragging.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handlePress = (val: string) => {
    if (val === 'C') {
      setDisplay('0');
      setEquation('');
    } else if (val === '=') {
      try {
        // eslint-disable-next-line no-eval
        const res = eval(equation + display); 
        setDisplay(String(res).slice(0, 10));
        setEquation('');
      } catch (e) {
        setDisplay('Error');
      }
    } else if (['+', '-', '*', '/'].includes(val)) {
      setEquation(display + val);
      setDisplay('0');
    } else {
      setDisplay(display === '0' ? val : display + val);
    }
  };

  return (
    <div 
      className="fixed z-[60] bg-stone-800 p-4 rounded-3xl shadow-2xl w-[280px] border-4 border-stone-700 select-none"
      style={{ left: position.x, top: position.y, touchAction: 'none' }}
    >
      <div 
        className="flex justify-between items-center mb-4 cursor-move bg-stone-700 rounded-t-xl p-2 -mt-4 -mx-4 rounded-b-none"
        onMouseDown={handleMouseDown}
        onTouchStart={(e) => {
           const touch = e.touches[0];
           isDragging.current = true;
           dragStart.current = { x: touch.clientX - position.x, y: touch.clientY - position.y };
        }}
        onTouchMove={(e) => {
           if (isDragging.current) {
             const touch = e.touches[0];
             setPosition({ x: touch.clientX - dragStart.current.x, y: touch.clientY - dragStart.current.y });
           }
        }}
      >
        <h3 className="text-white font-bold text-sm ml-2"> Calculator (Drag Me)</h3>
        <button onClick={onClose} className="text-stone-400 hover:text-white px-2">✕</button>
      </div>
      <div className="bg-stone-900 p-3 rounded-xl mb-4 text-right">
        <div className="text-stone-500 text-xs h-4">{equation}</div>
        <div className="text-white text-2xl font-mono">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {['7','8','9','/','4','5','6','*','1','2','3','-','C','0','=','+'].map(btn => (
          <button 
            key={btn} 
            onClick={() => handlePress(btn)}
            className={`p-2 rounded-xl font-bold text-lg active:scale-95 transition-transform ${
              ['/','*','-','+','='].includes(btn) ? 'bg-orange-500 text-white' : 
              btn === 'C' ? 'bg-red-500 text-white' : 'bg-stone-600 text-white hover:bg-stone-500'
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Scratchpad Component (Bottom Sheet) ---
const Scratchpad = ({ onClose }: { onClose: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => setIsDrawing(false);
  const clear = () => {
    const canvas = canvasRef.current;
    if(canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0,0, canvas.width, canvas.height);
    }
  }

  // Handle Resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if(canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[50vh] z-[50] flex flex-col bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.2)] rounded-t-3xl border-t-4 border-stone-200 animate-in slide-in-from-bottom duration-300">
      <div className="flex justify-between items-center px-4 py-2 border-b border-stone-200 bg-stone-50 rounded-t-3xl">
        <h3 className="font-bold text-stone-700 flex items-center gap-2 text-sm"><span className="text-xl">✏️</span> Draft Board</h3>
        <div className="flex gap-2">
            <button onClick={clear} className="px-3 py-1 bg-stone-200 hover:bg-stone-300 rounded-lg text-stone-600 font-bold text-xs transition-colors">Clear</button>
            <button onClick={onClose} className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg font-bold text-xs transition-colors">Close</button>
        </div>
      </div>
      <div className="flex-grow relative bg-white cursor-crosshair overflow-hidden touch-none">
         <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
         <canvas 
            ref={canvasRef}
            className="w-full h-full block"
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={stopDraw}
         />
      </div>
    </div>
  );
};

const GameView: React.FC<GameViewProps> = ({ 
  gameState, currentQ, questions, onOptionSelect, onNext, onSkip, onPrev, onReturnToMenu, onSave, onToggleTag, onUpdateTimer
}) => {
  const [seconds, setSeconds] = useState(gameState.elapsedTime);
  const [showCalc, setShowCalc] = useState(false);
  const [showDraft, setShowDraft] = useState(false);
  const [isHintVisible, setIsHintVisible] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  useEffect(() => {
    if (!gameState.isAnswered) {
      const interval = setInterval(() => {
        setSeconds(s => {
           const newTime = s + 1;
           onUpdateTimer(newTime);
           return newTime;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameState.isAnswered, onUpdateTimer]);

  useEffect(() => {
    setSeconds(gameState.elapsedTime);
  }, [gameState.elapsedTime]);

  // Reset hint state on new question
  useEffect(() => {
    setIsHintVisible(false);
  }, [currentQ?.id]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowRight' || e.key === 'Enter') {
         if (gameState.isAnswered) {
            e.preventDefault();
            onNext();
         }
      } else if (e.key === 'ArrowLeft') {
         onPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.isAnswered, onNext, onPrev]);

  if (!currentQ) return <div className="text-emerald-900 text-center p-10">Error: Question not found</div>;

  const isTagged = gameState.tags.includes(currentQ.id);

  const handleSkipClick = () => {
    if (!gameState.isAnswered) {
      onSkip(); 
    }
  };

  const handleHintClick = () => {
    if (gameState.isAnswered || gameState.mode === 'challenge') return;
    setIsHintVisible(!isHintVisible);
  };

  const formatTimer = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Generic hint if specific one is missing - though we aim to have specific ones now.
  const displayHint = currentQ.hint || `Try eliminating options that are clearly incorrect based on the topic of ${currentQ.topic}.`;

  return (
    <div className={`min-h-screen bg-amber-50 flex flex-col items-center p-2 md:p-4 font-sans text-stone-800 ${showDraft ? 'pb-[50vh]' : ''} transition-all duration-300`}>
      {showCalc && <DraggableCalculator onClose={() => setShowCalc(false)} />}
      {showDraft && <Scratchpad onClose={() => setShowDraft(false)} />}
      {showReportModal && (
        <ReportModal 
          isOpen={showReportModal} 
          onClose={() => setShowReportModal(false)}
          questionId={currentQ.id}
          questionSource={currentQ.source}
        />
      )}

      <div className="max-w-3xl w-full flex flex-col h-full">
        {/* Navigation & Tools */}
        <div className="flex flex-wrap justify-between items-center mb-4 px-1 gap-2">
           <button onClick={onReturnToMenu} className="text-stone-500 hover:text-stone-800 flex items-center text-sm font-bold transition-colors bg-white px-4 py-2 rounded-full border border-stone-200 shadow-sm hover:shadow-md">
             <span className="mr-2">🏡</span> Menu
           </button>
           
           <div className="flex flex-wrap gap-2 justify-end">
             <button 
                onClick={() => setShowCalc(!showCalc)} 
                className={`text-white text-sm font-bold px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all flex items-center ${showCalc ? 'bg-stone-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}
                title="Calculator"
             >
                <span className="mr-2">🧮</span> {showCalc ? 'Close' : 'Calculator'}
             </button>
             <button 
                onClick={() => setShowDraft(!showDraft)} 
                className={`text-white text-sm font-bold px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all flex items-center ${showDraft ? 'bg-stone-600 ring-2 ring-stone-400' : 'bg-gradient-to-br from-fuchsia-500 to-pink-500'}`}
                title="Draft Pad"
             >
                <span className="mr-2">✏️</span> {showDraft ? 'Hide Draft' : 'Draft'}
             </button>
             <button onClick={onSave} className="text-emerald-600 hover:text-emerald-800 text-sm font-bold transition-colors flex items-center bg-white px-4 py-2 rounded-full border border-emerald-100 shadow-sm hover:shadow-md">
               <span className="mr-2">💾</span> Save
             </button>
             <button onClick={() => setShowReportModal(true)} className="text-red-500 hover:text-red-700 text-sm font-bold transition-colors flex items-center bg-white px-3 py-2 rounded-full border border-red-100 shadow-sm hover:shadow-md" title="Report Bug">
               🚩
             </button>
           </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-6 bg-white p-4 rounded-3xl border border-stone-200 shadow-lg relative overflow-hidden">
           {isTagged && (
             <div className="absolute top-0 right-0 w-10 h-10 pointer-events-none">
                <div className="absolute top-0 right-0 border-t-[40px] border-r-[40px] border-t-amber-400 border-r-transparent rounded-bl-xl shadow-sm z-10"></div>
                <div className="absolute top-1 right-2 text-white text-xs font-bold z-20 transform rotate-45">★</div>
             </div>
           )}
          <div className="flex items-center space-x-3 border-r border-stone-100 pr-4">
            <div className="bg-amber-100 p-2 rounded-xl text-amber-500 hidden md:block">⚡</div>
            <div>
              <p className="text-[10px] md:text-xs text-stone-400 uppercase font-bold tracking-wider">Score</p>
              <p className="font-black text-lg md:text-xl leading-none text-stone-800">{gameState.score}</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center border-r border-stone-100 px-4">
            <div className={`text-sm font-mono font-bold px-3 py-1 mb-1 rounded-full transition-all duration-500 flex items-center border ${
                 gameState.isAnswered 
                   ? 'bg-stone-100 text-stone-500 border-stone-200' 
                   : 'bg-emerald-50 text-emerald-600 border-emerald-200 shadow-sm'
               }`}>
               {!gameState.isAnswered && (
                   <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
               )}
               {formatTimer(seconds)}
            </div>
            
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
              Question {gameState.currentQuestionIndex + 1} / {gameState.activeQuestionIds.length}
            </p>
            <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden mt-1">
              <div 
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${((gameState.currentQuestionIndex + 1) / gameState.activeQuestionIds.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-2 pl-4">
            {!gameState.isAnswered && (
             <button 
              onClick={handleSkipClick}
              className="p-2 px-4 rounded-xl transition-all flex items-center justify-center text-stone-500 bg-stone-100 hover:bg-stone-200 hover:text-stone-700 font-bold text-xs"
              title="Skip question to the end"
            >
              Skip ⏭
            </button>
            )}
            <div className="text-right hidden sm:block">
              <p className="text-[10px] md:text-xs text-stone-400 uppercase font-bold tracking-wider">Streak</p>
              <p className={`font-black text-lg leading-none ${gameState.streak > 2 ? 'text-orange-500' : 'text-stone-800'}`}>{gameState.streak} 🔥</p>
            </div>
          </div>
        </div>

        {/* Question Card Container */}
        <div className="bg-white text-stone-900 rounded-[2rem] shadow-xl border border-stone-100 overflow-hidden mb-6 flex-grow flex flex-col relative">
          <div className="bg-stone-50 border-b border-stone-100 px-4 md:px-6 py-3 flex justify-between items-center z-10 relative">
            <span className="text-[10px] md:text-xs font-bold text-stone-500 tracking-wider uppercase bg-white border border-stone-200 px-3 py-1 rounded-full">{currentQ.source}</span>
            
            <div className="flex items-center gap-2">
                {/* Hint Button */}
                {!gameState.isAnswered && gameState.mode !== 'challenge' && (
                  <button 
                    onClick={handleHintClick}
                    className={`
                      flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border shadow-sm transition-all
                      ${isHintVisible 
                        ? 'bg-yellow-200 text-yellow-800 border-yellow-300' 
                        : 'bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-200'
                      }
                    `}
                    title="Get a hint"
                  >
                    <span>💡</span> Hint
                  </button>
                )}

                <span className={`text-[10px] md:text-xs px-3 py-1 rounded-full font-bold border ${gameState.mode === 'mistake_review' ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                  {gameState.mode === 'mistake_review' ? 'Mistake Review' : currentQ.topic}
                </span>
            </div>
          </div>
          
          <div className="flex-grow overflow-y-auto relative custom-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="p-6 md:p-8"
              >
                {/* Hint Display */}
                {isHintVisible && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-yellow-800 text-sm font-medium flex items-start gap-3 shadow-sm"
                  >
                    <span className="text-xl">🤔</span>
                    <div>
                      <p className="font-bold uppercase text-[10px] tracking-wider mb-1 text-yellow-600">Guidance</p>
                      <FormattedText text={displayHint} />
                    </div>
                  </motion.div>
                )}

                <h2 className="text-lg md:text-xl font-bold leading-relaxed text-stone-800 mb-6 font-[Arial]">
                  <FormattedText text={currentQ.question} />
                </h2>

                {(currentQ.hasDiagram || currentQ.imagePath) && (
                  <div className="mb-6">
                     <DiagramContainer id={currentQ.id} imagePath={currentQ.imagePath} />
                  </div>
                )}

                {/* 2-Statement Questions (Tabulated) */}
                {currentQ.statements && currentQ.statements.length === 2 ? (
                  <div className="my-6 border-2 border-emerald-200 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-sm md:text-base border-collapse font-[Arial]">
                      <tbody>
                        <tr className="border-b-2 border-emerald-200">
                          <td className="bg-emerald-50 px-4 py-3 font-bold text-emerald-800 w-12 md:w-32 align-top text-xs md:text-xs uppercase tracking-wide border-r-2 border-emerald-200 text-center">
                             1st Statement
                          </td>
                          <td className="bg-white px-4 py-3 text-stone-800 font-semibold leading-relaxed">
                             <FormattedText text={currentQ.statements[0]} />
                          </td>
                        </tr>
                        <tr>
                          <td className="bg-emerald-50 px-4 py-3 font-bold text-emerald-800 w-12 md:w-32 align-top text-xs md:text-xs uppercase tracking-wide border-r-2 border-emerald-200 text-center">
                             2nd Statement
                          </td>
                          <td className="bg-white px-4 py-3 text-stone-800 font-semibold leading-relaxed">
                             <FormattedText text={currentQ.statements[1]} />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  // Standard Multiple Statements
                  currentQ.statements && (
                    <div className="bg-stone-50 border-2 border-stone-100 rounded-2xl p-5 mb-6 space-y-3 font-[Arial]">
                      {currentQ.statements.map((stmt, idx) => (
                        <div key={idx} className="flex items-start text-stone-700 font-medium text-left text-sm md:text-base">
                          <FormattedText text={stmt} />
                        </div>
                      ))}
                    </div>
                  )
                )}

                <div className="grid grid-cols-1 gap-3 font-[Arial]">
                  {currentQ.options.map((option, idx) => {
                    let btnClass = "w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all duration-200 font-bold relative flex items-center text-sm md:text-base ";
                    if (!gameState.isAnswered) {
                      btnClass += "border-stone-100 bg-white hover:border-emerald-300 hover:bg-emerald-50 cursor-pointer active:scale-[0.99] group shadow-sm hover:shadow-md";
                    } else {
                      if (idx === currentQ.correctIndex) {
                        btnClass += "border-emerald-400 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200 shadow-md";
                      } else if (idx === gameState.selectedOption) {
                        btnClass += "border-red-300 bg-red-50 text-red-900 shadow-sm";
                      } else {
                        btnClass += "border-stone-100 text-stone-400 opacity-60 bg-stone-50";
                      }
                    }

                    return (
                      <motion.button 
                        key={idx} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        disabled={gameState.isAnswered} 
                        onClick={() => onOptionSelect(idx)} 
                        className={btnClass}
                      >
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full mr-4 text-sm font-black transition-colors flex-shrink-0 ${
                          !gameState.isAnswered ? "bg-stone-100 text-stone-500 group-hover:bg-emerald-200 group-hover:text-emerald-700" :
                          idx === currentQ.correctIndex ? "bg-emerald-200 text-emerald-700" :
                          idx === gameState.selectedOption ? "bg-red-200 text-red-700" :
                          "bg-stone-100 text-stone-300"
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <FormattedText text={option} className="flex-grow" />
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="bg-stone-50 border-t border-stone-200 p-4 relative z-10">
             {gameState.isAnswered ? (
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.3 }}
                 >
                    <div className={`flex items-start space-x-4 mb-4 p-5 rounded-2xl border shadow-sm ${gameState.selectedOption === currentQ.correctIndex ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-stone-200'}`}>
                      <div className="mt-1 flex-shrink-0">
                        {gameState.selectedOption === currentQ.correctIndex 
                          ? <div className="text-3xl">🌵</div>
                          : <div className="text-3xl">🥀</div>
                        }
                      </div>
                      <div className="flex-grow">
                        <h3 className={`font-black text-lg mb-1 ${gameState.selectedOption === currentQ.correctIndex ? 'text-emerald-700' : 'text-stone-700'}`}>
                          {gameState.selectedOption === currentQ.correctIndex ? 'Correct!' : 'Keep Growing!'}
                        </h3>
                        <div className="text-stone-600 text-sm leading-relaxed font-[Arial]">
                          <span className="font-bold text-stone-800 uppercase text-[10px] tracking-wide bg-stone-200 px-2 py-0.5 rounded mr-2 align-middle font-sans">Why?</span>
                          <span className="align-middle"><FormattedText text={currentQ.explanation} /></span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={onPrev}
                        disabled={gameState.currentQuestionIndex === 0}
                        className="flex-1 py-4 bg-stone-200 text-stone-600 rounded-2xl font-black text-lg hover:bg-stone-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        ⏮ Prev
                      </button>
                      <button 
                        onClick={onNext} 
                        className="flex-[3] py-4 bg-emerald-500 text-white rounded-2xl font-black text-lg hover:bg-emerald-400 transition-all transform hover:scale-[1.01] active:scale-[0.98] shadow-lg shadow-emerald-200 flex items-center justify-center"
                      >
                        {gameState.currentQuestionIndex + 1 >= gameState.activeQuestionIds.length ? 'Finish Quiz 🎉' : 'Next Question ➜'} 
                      </button>
                    </div>
                 </motion.div>
             ) : (
                <div className="flex gap-3 h-14">
                   <button 
                      onClick={onPrev}
                      disabled={gameState.currentQuestionIndex === 0}
                      className="flex-1 py-3 bg-stone-100 text-stone-400 rounded-2xl font-bold text-base hover:bg-stone-200 hover:text-stone-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed border-2 border-stone-200 border-dashed"
                    >
                      ⏮ Prev
                   </button>
                   <div className="flex-[3] flex items-center justify-center border-2 border-stone-100 rounded-2xl bg-white text-stone-300 font-bold">
                      Select an option...
                   </div>
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameView;
