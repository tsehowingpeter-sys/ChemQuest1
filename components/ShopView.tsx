
import React, { useState } from 'react';
import { UserProfile, ShopItem } from '../types';
import { SHOP_ITEMS } from '../data/gameContent';

interface ShopViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (p: UserProfile) => void;
  onBack: () => void;
}

const ShopView: React.FC<ShopViewProps> = ({ userProfile, onUpdateProfile, onBack }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const handleBuy = (item: ShopItem) => {
    if (userProfile.currency >= item.cost) {
      onUpdateProfile({
        ...userProfile,
        currency: userProfile.currency - item.cost,
        inventory: [...userProfile.inventory, item.id]
      });
      alert(`You bought ${item.name}!`);
    } else {
      alert("Not enough Atoms!");
    }
  };

  const categories = ['all', 'hat', 'face', 'shirt', 'accessory', 'skin'];
  
  const filteredItems = activeCategory === 'all' 
    ? SHOP_ITEMS.filter(i => i.cost > 0) 
    : SHOP_ITEMS.filter(i => i.type === activeCategory && i.cost > 0);

  return (
    <div className="min-h-screen bg-indigo-50 flex flex-col items-center p-4">
      <div className="w-full max-w-3xl mt-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-indigo-500 hover:text-indigo-800">
             <span className="text-xl">🔙</span>
          </button>
          <div className="flex flex-col items-center">
             <h1 className="text-2xl font-black text-indigo-900">Item Shop</h1>
             <div className="bg-white px-4 py-1 rounded-full shadow-sm text-sm font-bold text-amber-600 border border-amber-200 mt-1">
                ⚛️ {userProfile.currency} Atoms
             </div>
          </div>
          <div className="w-12"></div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-2 custom-scrollbar">
           {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat)}
               className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-indigo-500 text-white shadow-md' : 'bg-white text-indigo-400 hover:bg-indigo-100'}`}
             >
               {cat.charAt(0).toUpperCase() + cat.slice(1)}
             </button>
           ))}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
           {filteredItems.map(item => {
             const isOwned = userProfile.inventory.includes(item.id);
             return (
               <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border-2 border-indigo-50 flex flex-col items-center hover:border-indigo-200 transition-colors">
                  <div className="w-16 h-16 bg-stone-100 rounded-xl mb-3 flex items-center justify-center text-3xl">
                     {/* Simple icons based on type for now */}
                     {item.type === 'hat' ? '🧢' : item.type === 'face' ? '😎' : item.type === 'shirt' ? '👕' : item.type === 'accessory' ? '🎒' : '🎨'}
                  </div>
                  <h3 className="font-bold text-stone-800 mb-1">{item.name}</h3>
                  <p className="text-xs font-bold text-amber-500 mb-4">⚛️ {item.cost}</p>
                  
                  <button
                    disabled={isOwned || userProfile.currency < item.cost}
                    onClick={() => handleBuy(item)}
                    className={`
                      w-full py-2 rounded-xl font-bold text-sm transition-all
                      ${isOwned 
                        ? 'bg-stone-100 text-stone-400 cursor-default'
                        : userProfile.currency >= item.cost 
                          ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-md hover:shadow-lg active:scale-95'
                          : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      }
                    `}
                  >
                    {isOwned ? 'Owned' : 'Buy'}
                  </button>
               </div>
             );
           })}
        </div>
      </div>
    </div>
  );
};

export default ShopView;
