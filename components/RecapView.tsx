
import React from 'react';
import { recapData } from '../data/recapContent';

interface RecapViewProps {
  activeModule?: string;
  onBack: () => void;
}

const RecapView: React.FC<RecapViewProps> = ({ activeModule, onBack }) => {
  const data = activeModule ? recapData[activeModule] : null;

  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col items-center p-4">
      <div className="w-full max-w-2xl mt-8 flex flex-col h-[90vh]">
         <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-emerald-600 hover:text-emerald-800">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h1 className="text-2xl font-black text-emerald-900 tracking-tight">Quick Revision</h1>
            <div className="w-12"></div> 
         </div>

         <div className="bg-white rounded-[2.5rem] shadow-xl border-4 border-emerald-100 flex-grow overflow-hidden flex flex-col">
            <div className="bg-emerald-100 p-6 border-b border-emerald-200">
               <h2 className="text-2xl font-black text-emerald-800">
                  {data ? data.title : "General Tips"}
               </h2>
            </div>
            
            <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
               {data ? (
                 <ul className="space-y-4">
                   {data.points.map((point, idx) => (
                     <li key={idx} className="flex items-start">
                        <span className="flex-shrink-0 w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-700 font-bold text-xs mr-3 mt-1">
                          {idx + 1}
                        </span>
                        <span className="text-stone-700 font-medium text-lg leading-relaxed">
                          {point}
                        </span>
                     </li>
                   ))}
                 </ul>
               ) : (
                 <div className="text-center text-stone-400 py-10">
                    <p>Select a specific topic to see revision notes.</p>
                 </div>
               )}
            </div>

            <div className="p-4 bg-stone-50 border-t border-stone-100 text-center">
               <button onClick={onBack} className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 px-8 rounded-2xl shadow-lg shadow-emerald-200 transition-transform active:scale-95">
                  Ready to Quiz!
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default RecapView;
