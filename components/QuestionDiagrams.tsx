
import React, { useState, useEffect } from 'react';

const DiagramContainer: React.FC<{ id: number; imagePath?: string }> = ({ id, imagePath }) => {
  // State to track which path attempt we are on
  const [pathIndex, setPathIndex] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Reset state if imagePath changes
  useEffect(() => {
    setPathIndex(0);
    setHasError(false);
    setIsLoading(true);
  }, [imagePath]);

  if (!imagePath) return null;

  // Potential paths to try in order of likelihood for this environment
  // Now supports topic subfolders like "topic1/image.jpg"
  const possiblePaths = [
    `public/images/${imagePath}`,
    `/public/images/${imagePath}`,
    `/images/${imagePath}`,
    `images/${imagePath}`
  ];

  const currentSrc = possiblePaths[pathIndex];

  const handleError = () => {
    if (pathIndex < possiblePaths.length - 1) {
      // Try next path
      setPathIndex(prev => prev + 1);
      // Keep loading true while we try next path
    } else {
      // All paths failed
      setHasError(true);
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  if (hasError) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
         <div className="text-center py-6">
            <div className="text-4xl mb-2 opacity-50">🖼️</div>
            <p className="text-slate-500 font-medium text-sm">Diagram Unavailable</p>
            <p className="text-xs text-slate-400 mt-1 font-mono break-all px-4">
              {imagePath}
            </p>
         </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4 min-h-[200px] relative">
       {isLoading && (
         <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 z-10">
           <svg className="animate-spin h-8 w-8 text-blue-500 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
           </svg>
           <span className="text-xs font-medium">Loading Diagram...</span>
         </div>
       )}
       <img 
          key={`${id}-${pathIndex}`} // Force re-render on path change
          src={currentSrc}
          alt={`Diagram for Question ${id}`} 
          className={`max-w-full max-h-80 object-contain rounded shadow-sm bg-white transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
          onError={handleError}
          onLoad={handleLoad}
       />
    </div>
  );
}

export default DiagramContainer;
