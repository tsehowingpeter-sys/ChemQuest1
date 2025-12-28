
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';

interface SynthesisLabProps {
  onBack: () => void;
}

const SynthesisLab: React.FC<SynthesisLabProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'edit' | 'create'>('edit');
  
  // Edit State (Gemini 2.5 Flash)
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState('');
  const [isProcessingEdit, setIsProcessingEdit] = useState(false);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [editError, setEditError] = useState<string | null>(null);
  
  // Create State (Gemini 3 Pro)
  const [createPrompt, setCreatePrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [imageSize, setImageSize] = useState('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);
  const [needsApiKey, setNeedsApiKey] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setEditedImage(null);
        setEditError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!selectedImage || !editPrompt) return;
    setIsProcessingEdit(true);
    setEditError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const [mimeType, base64Data] = selectedImage.split(';base64,');
      const actualMime = mimeType.split(':')[1];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: actualMime } },
            { text: `Please edit this image according to: ${editPrompt}. Output only resulting image.` }
          ]
        }
      });

      let found = false;
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setEditedImage(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
          found = true; break;
        }
      }
      if (!found) setEditError("Model didn't return an image part.");
    } catch (err) {
      console.error(err);
      setEditError("Synthesis failed! Check your connection.");
    } finally {
      setIsProcessingEdit(false);
    }
  };

  const handleCreate = async () => {
    if (!createPrompt) return;

    // Check API Key for Pro
    if (!(await window.aistudio.hasSelectedApiKey())) {
      setNeedsApiKey(true);
      return;
    }

    setIsGenerating(true);
    setCreateError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: createPrompt }] },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: imageSize as any
          }
        }
      });

      let found = false;
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setGeneratedImage(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
          found = true; break;
        }
      }
      if (!found) setCreateError("Model didn't return an image.");
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setNeedsApiKey(true);
      } else {
        setCreateError("Creation failed. Try another prompt.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectKey = async () => {
    await window.aistudio.openSelectKey();
    setNeedsApiKey(false);
    // Continue with creation after key selection
    handleCreate();
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col items-center p-4 pb-20 font-sans">
      <div className="w-full max-w-3xl mt-4">
        {/* Header with Anime Vibes */}
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="p-3 bg-white rounded-full shadow-md text-stone-500 hover:text-stone-800 transition-all border-2 border-white active:scale-90">
             <span className="text-xl font-bold">←</span>
          </button>
          <div className="text-center">
            <h1 className="text-4xl font-black text-emerald-800 uppercase italic tracking-tighter drop-shadow-sm">Alchemy Lab 🧪</h1>
            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em]">Synthesis & Transmutation</p>
          </div>
          <div className="w-12"></div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-white/50 backdrop-blur-sm p-1.5 rounded-3xl mb-8 border-2 border-white shadow-inner">
           <button 
             onClick={() => setActiveTab('edit')}
             className={`flex-1 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${activeTab === 'edit' ? 'bg-emerald-500 text-white shadow-lg' : 'text-stone-400 hover:text-stone-600'}`}
           >
             Transmute (Edit)
           </button>
           <button 
             onClick={() => setActiveTab('create')}
             className={`flex-1 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${activeTab === 'create' ? 'bg-purple-500 text-white shadow-lg' : 'text-stone-400 hover:text-stone-600'}`}
           >
             Create (Generate)
           </button>
        </div>

        <div className="bg-white rounded-[3rem] p-8 shadow-2xl border-4 border-white relative overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-50 rounded-full blur-3xl opacity-50" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-50 rounded-full blur-3xl opacity-50" />

          {activeTab === 'edit' ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
               <div className="w-full aspect-video bg-stone-50 rounded-[2.5rem] border-4 border-dashed border-emerald-100 flex items-center justify-center overflow-hidden relative group shadow-inner">
                  <AnimatePresence mode="wait">
                    {editedImage ? (
                      <motion.img key="edited" src={editedImage} className="w-full h-full object-contain p-2" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} />
                    ) : selectedImage ? (
                      <motion.img key="source" src={selectedImage} className="w-full h-full object-contain p-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
                    ) : (
                      <div className="text-emerald-200 text-center">
                         <span className="text-8xl block mb-2">📸</span>
                         <p className="font-black uppercase italic tracking-tighter">Load your research photo!</p>
                      </div>
                    )}
                  </AnimatePresence>
                  {isProcessingEdit && (
                    <div className="absolute inset-0 bg-emerald-500/80 backdrop-blur-sm flex flex-col items-center justify-center text-white z-20">
                      <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4" />
                      <p className="font-black text-xl italic uppercase tracking-widest animate-pulse">Transmuting...</p>
                    </div>
                  )}
               </div>

               <div className="space-y-4">
                  <button onClick={() => fileInputRef.current?.click()} className="w-full bg-emerald-100 text-emerald-700 font-black py-4 rounded-2xl hover:bg-emerald-200 transition-all border-2 border-emerald-200 uppercase tracking-tighter italic shadow-sm">
                    Select Target Subject
                  </button>
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />

                  <div className="relative">
                    <input 
                      type="text" value={editPrompt} onChange={(e) => setEditPrompt(e.target.value)}
                      placeholder='e.g. "Add a retro filter" or "Make it glowing"'
                      className="w-full bg-stone-50 border-4 border-stone-100 rounded-2xl p-5 pr-14 font-bold text-stone-800 focus:outline-none focus:border-emerald-300 transition-all shadow-inner"
                    />
                    <button 
                      disabled={!selectedImage || !editPrompt || isProcessingEdit}
                      onClick={handleEdit}
                      className="absolute right-3 top-3 bg-emerald-500 text-white p-3 rounded-xl disabled:opacity-30 transition-all hover:scale-110 active:scale-95 shadow-md"
                    >
                      <span className="text-xl">✨</span>
                    </button>
                  </div>
                  {editError && <p className="text-red-500 text-xs font-bold bg-red-50 p-3 rounded-xl border border-red-100 text-center">{editError}</p>}
               </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
               <div className="w-full aspect-video bg-stone-50 rounded-[2.5rem] border-4 border-dashed border-purple-100 flex items-center justify-center overflow-hidden relative group shadow-inner">
                  <AnimatePresence mode="wait">
                    {generatedImage ? (
                      <motion.img key="gen" src={generatedImage} className="w-full h-full object-contain p-2" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} />
                    ) : (
                      <div className="text-purple-200 text-center">
                         <span className="text-8xl block mb-2">🎨</span>
                         <p className="font-black uppercase italic tracking-tighter">Bring science to life!</p>
                      </div>
                    )}
                  </AnimatePresence>
                  {isGenerating && (
                    <div className="absolute inset-0 bg-purple-500/80 backdrop-blur-sm flex flex-col items-center justify-center text-white z-20">
                      <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4" />
                      <p className="font-black text-xl italic uppercase tracking-widest animate-pulse">Generating...</p>
                    </div>
                  )}
                  {needsApiKey && (
                    <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center p-8 text-center z-30">
                       <span className="text-5xl mb-4">🔑</span>
                       <h3 className="text-xl font-black text-stone-800 mb-2 uppercase italic">API Key Required</h3>
                       <p className="text-stone-500 text-sm mb-6 font-bold leading-relaxed">High-quality synthesis requires your personal access key. Please select a key from a paid project.</p>
                       <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-xs text-blue-500 font-bold mb-4 underline">Learn about billing</a>
                       <button onClick={handleSelectKey} className="bg-purple-600 text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest shadow-lg hover:bg-purple-500 transition-all">Select Key</button>
                    </div>
                  )}
               </div>

               <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                     <div className="space-y-1">
                        <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest px-2">Aspect Ratio</label>
                        <select 
                          value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)}
                          className="w-full bg-stone-50 border-2 border-stone-100 p-3 rounded-xl font-bold text-stone-700 outline-none focus:border-purple-300 transition-all"
                        >
                          {["1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9", "21:9"].map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest px-2">Image Quality</label>
                        <select 
                          value={imageSize} onChange={(e) => setImageSize(e.target.value)}
                          className="w-full bg-stone-50 border-2 border-stone-100 p-3 rounded-xl font-bold text-stone-700 outline-none focus:border-purple-300 transition-all"
                        >
                          {["1K", "2K", "4K"].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                     </div>
                  </div>

                  <div className="relative">
                    <input 
                      type="text" value={createPrompt} onChange={(e) => setCreatePrompt(e.target.value)}
                      placeholder='Describe your masterpiece...'
                      className="w-full bg-stone-50 border-4 border-stone-100 rounded-2xl p-5 pr-14 font-bold text-stone-800 focus:outline-none focus:border-purple-300 transition-all shadow-inner"
                    />
                    <button 
                      disabled={!createPrompt || isGenerating}
                      onClick={handleCreate}
                      className="absolute right-3 top-3 bg-purple-500 text-white p-3 rounded-xl disabled:opacity-30 transition-all hover:scale-110 active:scale-95 shadow-md"
                    >
                      <span className="text-xl">🎨</span>
                    </button>
                  </div>
                  {createError && <p className="text-red-500 text-xs font-bold bg-red-50 p-3 rounded-xl border border-red-100 text-center">{createError}</p>}
               </div>
            </motion.div>
          )}
        </div>

        {/* Suggestion Chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {(activeTab === 'edit' ? ["Retro filter", "Anime style", "Add chemicals", "Make it high contrast"] : ["Futuristic lab", "Crystal structure", "Chemistry wizard", "Atomic burst"]).map(s => (
            <button 
              key={s}
              onClick={() => activeTab === 'edit' ? setEditPrompt(s) : setCreatePrompt(s)}
              className="bg-white px-4 py-2 rounded-full text-[10px] font-black text-stone-500 border-2 border-stone-100 hover:border-emerald-400 hover:text-emerald-500 transition-all shadow-sm"
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SynthesisLab;
