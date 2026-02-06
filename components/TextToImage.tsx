
import React, { useState } from 'react';
import { AspectRatio } from '../types';
import { GeminiService } from '../services/geminiService';
import LoadingOverlay from './ui/LoadingOverlay';

const TextToImage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      const url = await GeminiService.generateImageFromText(prompt, aspectRatio);
      setResultImage(url);
    } catch (err: any) {
      setError(err.message || "Failed to generate image.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `banana-ai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 lg:p-8 flex flex-col lg:flex-row gap-8">
      {isGenerating && <LoadingOverlay message="Peeling the pixels..." />}
      
      {/* Input Section */}
      <div className="w-full lg:w-1/3 flex flex-col gap-6">
        <div className="glass p-6 rounded-3xl space-y-4">
          <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider">Prompt</label>
          <textarea
            className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white focus:ring-2 focus:ring-amber-500 outline-none min-h-[120px] resize-none"
            placeholder="A cyberpunk cat wearing sunglasses in Neo-Tokyo, 8k resolution, cinematic lighting..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider">Aspect Ratio</label>
          <div className="grid grid-cols-3 gap-2">
            {(['1:1', '16:9', '9:16', '4:3', '3:4'] as AspectRatio[]).map((ratio) => (
              <button
                key={ratio}
                onClick={() => setAspectRatio(ratio)}
                className={`py-2 px-3 rounded-xl border text-sm font-medium transition-all ${
                  aspectRatio === ratio
                    ? 'bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20'
                    : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
          >
            <span>Generate Magic</span>
          </button>
          
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>
      </div>

      {/* Result Section */}
      <div className="w-full lg:w-2/3 min-h-[400px] flex items-center justify-center">
        {resultImage ? (
          <div className="flex flex-col items-center gap-4 w-full group">
            <div className="relative rounded-3xl overflow-hidden glass p-2 w-full animate-in fade-in zoom-in duration-500">
              <img src={resultImage} alt="AI Generated" className="w-full h-auto rounded-2xl shadow-2xl" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                 <p className="text-white font-medium">Click download to save</p>
              </div>
            </div>
            <button
              onClick={downloadImage}
              className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-white font-medium transition-colors"
            >
              Download Image
            </button>
          </div>
        ) : (
          <div className="glass w-full h-full flex flex-col items-center justify-center rounded-3xl border-dashed border-white/20 p-12 text-center text-gray-500">
             <div className="w-16 h-16 mb-4 rounded-full bg-white/5 flex items-center justify-center">
                <svg className="w-8 h-8 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
             </div>
             <p className="text-lg">Your creation will appear here</p>
             <p className="text-sm opacity-60">Describe something amazing and click generate</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TextToImage;
