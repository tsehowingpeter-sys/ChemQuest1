
import React, { ReactNode } from 'react';

interface TopicCardProps {
  title: string;
  subtitle: string;
  onClick: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  color?: 'blue' | 'emerald' | 'orange' | 'slate' | 'indigo';
  titleClassName?: string;
}

const TopicCard: React.FC<TopicCardProps> = ({ title, subtitle, onClick, disabled, icon, color = 'emerald', titleClassName }) => {
  if (disabled) {
    return (
      <button disabled className="w-full p-4 bg-stone-100 rounded-3xl text-left border border-stone-200 opacity-60 cursor-not-allowed flex items-center gap-4 grayscale">
        <div className="w-12 h-12 bg-stone-200 rounded-2xl flex items-center justify-center text-stone-400 text-xl flex-shrink-0">
           {icon || '🔒'}
        </div>
        <div>
          <h3 className="text-stone-400 font-bold text-lg">{title}</h3>
          <p className="text-stone-400 text-sm">{subtitle}</p>
        </div>
      </button>
    );
  }

  const colorClasses = {
    blue: "bg-blue-50 border-blue-100 hover:bg-blue-100 hover:border-blue-200",
    emerald: "bg-emerald-50 border-emerald-100 hover:bg-emerald-100 hover:border-emerald-200",
    orange: "bg-orange-50 border-orange-100 hover:bg-orange-100 hover:border-orange-200",
    slate: "bg-stone-50 border-stone-200 hover:bg-stone-100 hover:border-stone-300",
    indigo: "bg-indigo-50 border-indigo-100 hover:bg-indigo-100 hover:border-indigo-200",
  };
  
  const textClasses = {
     blue: "text-blue-900",
     emerald: "text-emerald-900",
     orange: "text-orange-900",
     slate: "text-stone-800",
     indigo: "text-indigo-900",
  }

  const bgClass = colorClasses[color];
  const textClass = textClasses[color];

  return (
    <button 
      onClick={onClick}
      className={`group relative w-full p-3 md:p-4 rounded-3xl text-left transition-all duration-300 shadow-sm hover:shadow-md border-2 ${bgClass} transform active:scale-[0.98] overflow-hidden`}
    >
      <div className="flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3 md:gap-4 w-full">
           {icon && (
             <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-2xl flex items-center justify-center text-xl md:text-2xl shadow-sm border border-white/50 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
               {icon}
             </div>
           )}
           <div className="min-w-0 flex-1">
             <h3 className={`font-black leading-tight tracking-tight ${textClass} break-words ${titleClassName || 'text-base md:text-lg'}`}>{title}</h3>
             <p className="text-stone-500 text-xs md:text-sm font-semibold break-words leading-tight mt-0.5">{subtitle}</p>
           </div>
        </div>
        <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0 ml-2">
          <svg className="w-3 h-3 md:w-4 md:h-4 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
        </div>
      </div>
    </button>
  );
};

export default TopicCard;
