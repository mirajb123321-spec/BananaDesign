
import React, { useState } from 'react';
import { AppTab } from './types';
import TextToImage from './components/TextToImage';
import PosterMaker from './components/PosterMaker';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.TEXT_TO_IMAGE);

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-white/5 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center rotate-3 shadow-lg shadow-amber-500/30">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-white">
              BANANA<span className="text-amber-500">POSTER</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-2 bg-white/5 p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab(AppTab.TEXT_TO_IMAGE)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === AppTab.TEXT_TO_IMAGE 
                ? 'bg-white text-black shadow-md' 
                : 'text-gray-400 hover:text-white'
              }`}
            >
              Text to Image
            </button>
            <button
              onClick={() => setActiveTab(AppTab.POSTER_REMIX)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === AppTab.POSTER_REMIX 
                ? 'bg-white text-black shadow-md' 
                : 'text-gray-400 hover:text-white'
              }`}
            >
              Poster Remix
            </button>
          </nav>

          <div className="hidden lg:block text-xs font-mono text-gray-500">
            API STATUS: <span className="text-emerald-500">CONNECTED</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mt-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <h2 className="text-4xl lg:text-6xl font-black mb-4 tracking-tight">
            {activeTab === AppTab.TEXT_TO_IMAGE ? (
              <>Craft Stunning <span className="gradient-text">Visuals</span></>
            ) : (
              <>Revolutionize Your <span className="gradient-text">Posters</span></>
            )}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            {activeTab === AppTab.TEXT_TO_IMAGE 
              ? "Transform your wildest imagination into high-quality imagery instantly using Gemini 2.5 Nano Banana AI."
              : "Upload any poster and watch as AI generates three distinct creative redesigns, keeping your core message intact."}
          </p>
        </div>

        {activeTab === AppTab.TEXT_TO_IMAGE ? <TextToImage /> : <PosterMaker />}
      </main>

      {/* Mobile Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden z-50">
        <div className="glass px-6 py-4 rounded-full flex items-center gap-8 border border-white/20 shadow-2xl">
          <button
            onClick={() => setActiveTab(AppTab.TEXT_TO_IMAGE)}
            className={`flex flex-col items-center gap-1 ${activeTab === AppTab.TEXT_TO_IMAGE ? 'text-amber-500' : 'text-gray-500'}`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-[10px] font-bold uppercase">Generate</span>
          </button>
          <button
            onClick={() => setActiveTab(AppTab.POSTER_REMIX)}
            className={`flex flex-col items-center gap-1 ${activeTab === AppTab.POSTER_REMIX ? 'text-amber-500' : 'text-gray-500'}`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span className="text-[10px] font-bold uppercase">Poster</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
