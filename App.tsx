import React, { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PlantDetails from './components/PlantDetails';
import { identifyPlant } from './services/geminiService';
import { AnalysisState, PlantInfo } from './types';

function App() {
  const [selectedImageBase64, setSelectedImageBase64] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    result: null,
  });

  const handleImageSelect = async (file: File, base64: string, preview: string) => {
    setSelectedImageBase64(base64);
    setAnalysis({ isLoading: true, error: null, result: null });
    
    // Smooth scroll to view
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const result = await identifyPlant(base64);
      setAnalysis({
        isLoading: false,
        error: null,
        result: result,
      });
    } catch (err: any) {
      setAnalysis({
        isLoading: false,
        error: err.message || "识别过程中发生了错误，请重试。",
        result: null,
      });
    }
  };

  const handleClear = () => {
    setSelectedImageBase64(null);
    setAnalysis({ isLoading: false, error: null, result: null });
  };

  return (
    <div className="min-h-screen px-4 pb-10">
      <div className="max-w-4xl mx-auto">
        <Header />
        
        <main className="mt-6 flex flex-col items-center">
          <ImageUploader 
            onImageSelect={handleImageSelect}
            selectedImage={selectedImageBase64}
            onClear={handleClear}
            isLoading={analysis.isLoading}
          />

          {analysis.isLoading && (
            <div className="flex flex-col items-center justify-center py-12 animate-pulse">
              <div className="relative">
                <div className="absolute inset-0 bg-green-400 blur-xl opacity-20 rounded-full"></div>
                <Loader2 className="w-12 h-12 text-green-600 animate-spin relative z-10" />
              </div>
              <p className="mt-6 text-green-800 font-medium text-lg">正在分析植物特征...</p>
              <p className="text-green-600/60 text-sm mt-2">AI 正在查询植物数据库</p>
            </div>
          )}

          {analysis.error && (
            <div className="w-full max-w-md bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl shadow-sm text-center mb-8 animate-fade-in">
              <p className="font-semibold">出错啦</p>
              <p className="text-sm mt-1">{analysis.error}</p>
              <button 
                onClick={handleClear}
                className="mt-3 text-sm underline hover:text-red-800"
              >
                重试
              </button>
            </div>
          )}

          {!analysis.isLoading && analysis.result && (
            <div className="w-full">
               {/* Divider */}
               <div className="flex items-center justify-center gap-2 mb-8 opacity-50">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <div className="h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent w-32"></div>
                <Sparkles className="w-4 h-4 text-emerald-400" />
               </div>
               
               <PlantDetails data={analysis.result} />
            </div>
          )}
        </main>
      </div>
      
      {/* Footer */}
      <footer className="text-center text-slate-400 text-xs py-8 mt-auto">
        <p>© 2024 PlantLens AI. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
}

export default App;
