
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';

interface ImageEditorViewProps {
  onBack: () => void;
}

const ImageEditorView: React.FC<ImageEditorViewProps> = ({ onBack }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcessImage = async () => {
    if (!selectedImage || !prompt) return;

    setIsProcessing(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const [mimeType, base64Data] = selectedImage.split(';base64,');
      const actualMime = mimeType.split(':')[1];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: actualMime,
              },
            },
            {
              text: `Please edit this image according to the following instruction: ${prompt}. Output only the resulting image data.`,
            },
          ],
        },
      });

      let foundImage = false;
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          setEditedImage(imageUrl);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        setError("The model didn't return an image. It might have responded with text instead.");
        console.log(response.text);
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while processing the image. Please try a different prompt.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col items-center p-4 pb-20">
      <div className="w-full max-w-2xl mt-4">
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-stone-500 hover:text-stone-800 transition-transform active:scale-90">
             <span className="text-xl font-bold">←</span>
          </button>
          <h1 className="text-2xl font-black text-emerald-800 uppercase tracking-tighter italic">Alchemy Lab 🛠️</h1>
          <div className="w-12"></div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border-4 border-white mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
            <span className="text-8xl">🔮</span>
          </div>

          <p className="text-stone-600 font-bold mb-4 text-center uppercase tracking-widest text-sm">
            Transform your science photos!
          </p>

          <div className="flex flex-col gap-6 items-center">
            {/* Image Preview Container */}
            <div className="w-full aspect-video bg-stone-50 rounded-3xl border-4 border-dashed border-emerald-200 flex items-center justify-center overflow-hidden relative group shadow-inner">
              <AnimatePresence mode="wait">
                {editedImage ? (
                  <motion.img 
                    key="edited"
                    src={editedImage} 
                    className="w-full h-full object-contain"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                ) : selectedImage ? (
                  <motion.img 
                    key="original"
                    src={selectedImage} 
                    className="w-full h-full object-contain"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                ) : (
                  <motion.div 
                    key="empty"
                    className="text-emerald-300 text-center p-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-6xl block mb-2">📸</span>
                    <p className="font-black uppercase italic">No photo loaded!</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {isProcessing && (
                <div className="absolute inset-0 bg-emerald-500/80 backdrop-blur-sm flex flex-col items-center justify-center text-white z-20">
                  <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="font-black text-xl italic uppercase tracking-tighter animate-pulse">Synthesizing...</p>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="w-full space-y-4">
              <div className="flex gap-2">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 bg-stone-800 text-white font-black py-4 rounded-2xl hover:bg-stone-700 active:translate-y-1 transition-all shadow-[0_4px_0_#111]"
                >
                  UPLOAD PHOTO
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  className="hidden" 
                  accept="image/*"
                />
              </div>

              <div className="relative">
                <input 
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder='e.g. "Add a retro filter" or "Make it anime style"'
                  className="w-full bg-emerald-50 border-4 border-emerald-100 rounded-2xl p-4 pr-12 font-bold text-emerald-900 placeholder:text-emerald-200 focus:outline-none focus:border-emerald-300 transition-all shadow-inner"
                />
                <button 
                  disabled={!selectedImage || !prompt || isProcessing}
                  onClick={handleProcessImage}
                  className="absolute right-3 top-3 bg-emerald-500 text-white p-2 rounded-xl disabled:opacity-30 disabled:grayscale transition-all hover:scale-105 active:scale-95 shadow-md"
                >
                  <span className="text-xl">✨</span>
                </button>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 text-red-600 p-4 rounded-2xl font-bold border-2 border-red-100 text-sm flex items-center gap-2"
                >
                  <span>⚠️</span> {error}
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap justify-center gap-2">
          {["Make it anime style", "Add a lab background", "Add a retro filter", "Make it high contrast"].map(s => (
            <button 
              key={s}
              onClick={() => setPrompt(s)}
              className="bg-white px-4 py-2 rounded-full text-xs font-black text-stone-500 border border-stone-200 hover:border-emerald-400 hover:text-emerald-500 transition-colors shadow-sm"
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageEditorView;
