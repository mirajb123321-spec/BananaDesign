
import React, { useState, useRef } from 'react';
import { GeminiService } from '../services/geminiService';
import LoadingOverlay from './ui/LoadingOverlay';

const PosterMaker: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [styleInstruction, setStyleInstruction] = useState('');
  const [variations, setVariations] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setVariations([]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemix = async () => {
    if (!uploadedImage) return;
    setIsProcessing(true);
    setError(null);
    try {
      const results = await GeminiService.remixPoster(uploadedImage, styleInstruction);
      setVariations(results);
    } catch (err: any) {
      setError(err.message || "Failed to remix poster.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8">
      {isProcessing && <LoadingOverlay message="Generating 3 similar but fresh designs..." />}

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left: Controls & Upload */}
        <div className="w-full lg:w-1/3 space-y-6">
          <div className="glass p-6 rounded-3xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
              Original Design
            </h2>
            
            <p className="text-xs text-gray-400 -mt-4">
              Upload your design. We'll generate 3 unique variations that follow the same essence but look completely fresh.
            </p>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative aspect-[3/4] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${
                uploadedImage ? 'border-amber-500/50' : 'border-white/10 hover:border-white/30'
              }`}
            >
              {uploadedImage ? (
                <img src={uploadedImage} alt="Uploaded" className="w-full h-full object-cover rounded-2xl" />
              ) : (
                <div className="text-center p-6">
                  <svg className="w-12 h-12 mx-auto mb-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-gray-400 font-medium text-sm">Click to upload original poster</p>
                  <p className="text-[10px] text-gray-600 mt-2">WE WILL CREATE SIMILAR BUT DIFFERENT DESIGNS</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*" 
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider">Custom Preferences</label>
                <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-bold">OPTIONAL</span>
              </div>
              <input
                type="text"
                placeholder="Ex: Keep the text, make the colors cooler..."
                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                value={styleInstruction}
                onChange={(e) => setStyleInstruction(e.target.value)}
              />
              <button
                onClick={handleRemix}
                disabled={!uploadedImage || isProcessing}
                className="w-full py-4 bg-amber-500 text-black font-bold rounded-2xl hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20 disabled:opacity-30 disabled:hover:bg-amber-500"
              >
                Generate 3 Fresh Variations
              </button>
              {error && <p className="text-red-400 text-sm p-3 bg-red-400/10 rounded-xl border border-red-400/20">{error}</p>}
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="w-full lg:w-2/3">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
              The "Different but Similar" Results
            </h2>
          </div>
          
          {variations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {variations.map((url, idx) => (
                <div key={idx} className="flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] glass rounded-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${idx * 150}ms` }}>
                    <img src={url} alt={`Variation ${idx + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-amber-500 text-[10px] font-bold px-2 py-1 rounded-md border border-white/10">
                      VARIATION {idx + 1}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                      <p className="text-white text-xs font-medium opacity-80">
                        {idx === 0 ? "Minimalist Remix" : idx === 1 ? "Atmospheric Shift" : "Creative Evolution"}
                      </p>
                    </div>
                  </div>
                  <a 
                    href={url} 
                    download={`banana-remix-${idx + 1}.png`}
                    className="flex items-center justify-center gap-2 py-3 text-sm text-gray-300 hover:text-white transition-colors border border-white/5 rounded-xl bg-white/5 hover:bg-white/10"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Save Design
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full min-h-[500px] glass rounded-3xl flex flex-col items-center justify-center p-12 text-center text-gray-600 border-dashed border-white/10">
              <div className="w-20 h-20 mb-6 bg-white/5 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <p className="text-lg font-medium text-gray-400">Ready to Remix</p>
              <p className="text-sm opacity-60 mt-2 max-w-xs">Upload your image to see 3 different takes on your original design.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PosterMaker;
