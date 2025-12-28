
import React from 'react';
import { AvatarConfig } from '../types';
import { SHOP_ITEMS } from '../data/gameContent';

interface AvatarProps {
  config: AvatarConfig;
  size?: number; // size in pixels
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({ config, size = 100, className = "" }) => {
  
  // Helpers to get item details
  const getSkinColor = () => SHOP_ITEMS.find(i => i.id === config.skinColor)?.color || '#fca5a5';
  const getShirtColor = () => SHOP_ITEMS.find(i => i.id === config.shirtId)?.color || '#ffffff';
  
  const hat = config.hatId;
  const face = config.faceId;
  const acc = config.accessoryId;

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={`rounded-full bg-sky-100 border-2 border-sky-200 overflow-hidden ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* --- Body/Shirt --- */}
      <path 
        d="M20,100 Q20,70 50,70 Q80,70 80,100 Z" 
        fill={getShirtColor()} 
        stroke="#333" strokeWidth="1"
      />
      {/* Shirt Detail (Collar) */}
      <path d="M40,70 L50,85 L60,70" fill="none" stroke="#333" strokeWidth="1" opacity="0.5"/>

      {/* --- Head --- */}
      <circle cx="50" cy="45" r="25" fill={getSkinColor()} stroke="#333" strokeWidth="1" />

      {/* --- Face --- */}
      {/* Eyes Base */}
      <circle cx="42" cy="42" r="3" fill="#333" />
      <circle cx="58" cy="42" r="3" fill="#333" />
      {/* Mouth Base */}
      <path d="M40,55 Q50,60 60,55" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />

      {/* Face Accessories */}
      {face === 'face_cool' && (
        <g>
           <rect x="35" y="38" width="30" height="10" rx="2" fill="#111" />
           <line x1="35" y1="40" x2="28" y2="38" stroke="#111" strokeWidth="1" />
           <line x1="65" y1="40" x2="72" y2="38" stroke="#111" strokeWidth="1" />
        </g>
      )}
      {face === 'face_nerd' && (
        <g>
           <circle cx="42" cy="42" r="6" fill="none" stroke="#333" strokeWidth="1.5" />
           <circle cx="58" cy="42" r="6" fill="none" stroke="#333" strokeWidth="1.5" />
           <line x1="48" y1="42" x2="52" y2="42" stroke="#333" strokeWidth="1.5" />
        </g>
      )}
      {face === 'face_mask' && (
        <rect x="35" y="48" width="30" height="15" rx="3" fill="#fff" stroke="#333" strokeWidth="1" />
      )}
      {face === 'face_monocle' && (
        <g>
           <circle cx="58" cy="42" r="7" fill="none" stroke="#eab308" strokeWidth="1.5" />
           <line x1="65" y1="42" x2="65" y2="60" stroke="#eab308" strokeWidth="1" />
        </g>
      )}

      {/* --- Hat --- */}
      {hat === 'hat_cap' && (
        <g transform="translate(0,-5)">
           <path d="M30,30 Q50,15 70,30" fill="#3b82f6" stroke="#333" strokeWidth="1" />
           <rect x="25" y="28" width="50" height="5" fill="#3b82f6" stroke="#333" strokeWidth="1"/>
        </g>
      )}
      {hat === 'hat_beanie' && (
        <path d="M28,35 Q50,10 72,35 L70,40 L30,40 Z" fill="#ef4444" stroke="#333" strokeWidth="1" />
      )}
      {hat === 'hat_grad' && (
        <g transform="translate(0,-10)">
           <rect x="25" y="25" width="50" height="5" fill="#333" />
           <path d="M20,25 L50,15 L80,25 L50,35 Z" fill="#333" stroke="#000" strokeWidth="1" />
           <line x1="80" y1="25" x2="80" y2="45" stroke="#facc15" strokeWidth="1" />
        </g>
      )}
      {hat === 'hat_crown' && (
        <path d="M30,35 L30,20 L40,30 L50,15 L60,30 L70,20 L70,35 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
      )}
      {hat === 'hat_cactus' && (
        <g transform="translate(0,-15)">
           <path d="M40,35 L40,15 Q50,10 60,15 L60,35 Z" fill="#22c55e" stroke="#14532d" strokeWidth="1" />
           <path d="M60,25 L65,20" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {/* --- Accessory (Held in hand roughly) --- */}
      {acc === 'acc_flask' && (
        <g transform="translate(75, 75) scale(0.6)">
           <path d="M10,0 L20,0 L25,10 L30,30 L0,30 L5,10 Z" fill="#a5f3fc" stroke="#333" strokeWidth="2" />
        </g>
      )}
      {acc === 'acc_atom' && (
        <g transform="translate(75, 75) scale(0.5)">
           <circle cx="15" cy="15" r="5" fill="#3b82f6" />
           <ellipse cx="15" cy="15" rx="15" ry="5" fill="none" stroke="#60a5fa" strokeWidth="1" transform="rotate(45 15 15)" />
           <ellipse cx="15" cy="15" rx="15" ry="5" fill="none" stroke="#60a5fa" strokeWidth="1" transform="rotate(-45 15 15)" />
        </g>
      )}
      {acc === 'acc_medal' && (
        <g transform="translate(35, 75)">
           <circle cx="15" cy="15" r="8" fill="#facc15" stroke="#ca8a04" />
           <path d="M15,7 L15,0" stroke="#ef4444" strokeWidth="2" />
        </g>
      )}

    </svg>
  );
};

export default Avatar;
