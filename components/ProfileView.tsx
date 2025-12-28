

import React, { useState } from 'react';
import { UserProfile, AvatarConfig } from '../types';
import Avatar from './Avatar';
import { SHOP_ITEMS } from '../data/gameContent';

interface ProfileViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (p: UserProfile) => void;
  onBack: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ userProfile, onUpdateProfile, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(userProfile.name);
  const [activeTab, setActiveTab] = useState<'avatar' | 'stats'>('avatar');

  const handleSaveName = () => {
    onUpdateProfile({ ...userProfile, name: tempName });
    setIsEditing(false);
  };

  const handleEquip = (type: keyof AvatarConfig, id: string) => {
    onUpdateProfile({
      ...userProfile,
      avatar: { ...userProfile.avatar, [type]: id }
    });
  };

  // Group inventory by type
  const inventoryItems = SHOP_ITEMS.filter(item => 
    userProfile.inventory.includes(item.id) || item.cost === 0
  );

  const getItemsByType = (type: string) => inventoryItems.filter(i => i.type === type);

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col items-center p-4">
      <div className="w-full max-w-2xl mt-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-stone-500 hover:text-stone-800">
             <span className="text-xl">🔙</span>
          </button>
          <h1 className="text-2xl font-black text-stone-800">My Profile</h1>
          <div className="w-12"></div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border-4 border-white mb-6">
           <div className="flex flex-col items-center">
              <Avatar config={userProfile.avatar} size={140} className="mb-4 shadow-lg border-4 border-emerald-100" />
              
              <div className="flex items-center gap-2 mb-2">
                {isEditing ? (
                  <div className="flex gap-2">
                    <input 
                      className="border-2 border-emerald-200 rounded-xl px-3 py-1 font-bold text-stone-700 focus:outline-none focus:border-emerald-400"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      maxLength={12}
                    />
                    <button onClick={handleSaveName} className="bg-emerald-500 text-white px-3 py-1 rounded-xl font-bold text-sm">Save</button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-black text-stone-800">{userProfile.name}</h2>
                    <button onClick={() => setIsEditing(true)} className="text-stone-400 hover:text-stone-600 text-sm">✏️</button>
                  </>
                )}
              </div>
              
              <div className="flex gap-4 mt-2">
                 <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                    <span>⚛️</span> {userProfile.currency} Atoms
                 </div>
                 <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                    <span>⭐</span> {userProfile.totalScore} Score
                 </div>
              </div>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 bg-white p-2 rounded-2xl shadow-sm">
           <button 
             onClick={() => setActiveTab('avatar')}
             className={`flex-1 py-3 rounded-xl font-bold transition-colors ${activeTab === 'avatar' ? 'bg-emerald-500 text-white' : 'text-stone-500 hover:bg-stone-100'}`}
           >
             Customize Avatar
           </button>
           <button 
             onClick={() => setActiveTab('stats')}
             className={`flex-1 py-3 rounded-xl font-bold transition-colors ${activeTab === 'stats' ? 'bg-emerald-500 text-white' : 'text-stone-500 hover:bg-stone-100'}`}
           >
             Statistics
           </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-[2rem] p-6 shadow-lg border-2 border-stone-100">
           {activeTab === 'avatar' && (
             <div className="space-y-6">
                {['skin', 'hat', 'face', 'shirt', 'accessory'].map(type => (
                  <div key={type}>
                     <h3 className="font-black text-stone-400 uppercase tracking-wider text-sm mb-3">{type}</h3>
                     <div className="flex flex-wrap gap-3">
                        {getItemsByType(type).map(item => {
                           // Type casting for key access
                           const configKey = type === 'skin' ? 'skinColor' : `${type}Id` as keyof AvatarConfig;
                           const isEquipped = userProfile.avatar[configKey] === item.id;
                           
                           return (
                             <button
                               key={item.id}
                               onClick={() => handleEquip(configKey, item.id)}
                               className={`
                                 p-3 rounded-xl border-2 font-bold text-sm transition-all
                                 ${isEquipped 
                                   ? 'bg-emerald-100 border-emerald-500 text-emerald-800 ring-2 ring-emerald-200' 
                                   : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-white hover:shadow-md'
                                 }
                               `}
                             >
                               {item.name}
                             </button>
                           );
                        })}
                     </div>
                  </div>
                ))}
             </div>
           )}

           {activeTab === 'stats' && (
             <div className="space-y-4">
                <div className="p-4 bg-stone-50 rounded-2xl">
                   <p className="text-stone-500 font-bold text-sm uppercase">Total Questions Answered</p>
                   <p className="text-3xl font-black text-stone-800">
                     {Object.values(userProfile.topicProgress).reduce((a: number, b: number) => a+b, 0) /* Placeholder logic */} 
                     {/* Better to store distinct stat, but for now we can rely on score roughly or just static */}
                     --
                   </p>
                   <p className="text-xs text-stone-400 mt-1">* Stats tracking will improve in future updates</p>
                </div>
                {/* Topic progress could be visualized here later */}
             </div>
           )}
        </div>

      </div>
    </div>
  );
};

export default ProfileView;
