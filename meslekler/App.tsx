import React, { useState } from 'react';
import Header from './components/Header';
import UploadArea from './components/UploadArea';
import ProfessionCard from './components/ProfessionCard';
import LoadingScreen from './components/LoadingScreen';
import { PROFESSIONS } from './constants';
import { transformImage } from './services/geminiService';
import { AppStep } from './types';
import { ArrowLeft, ArrowRight, Download, RefreshCw, X } from 'lucide-react';

function App() {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [sourceImage, setSourceImage] = useState<{ base64: string; mimeType: string; fullUri: string } | null>(null);
  const [selectedProfessionId, setSelectedProfessionId] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Handle image upload
  const handleImageSelected = (base64: string, mimeType: string) => {
    setSourceImage({
      base64,
      mimeType,
      fullUri: `data:${mimeType};base64,${base64}`
    });
    setStep(AppStep.SELECT_PROFESSION);
  };

  // Handle generation process
  const handleGenerate = async () => {
    if (!sourceImage || !selectedProfessionId) return;

    const profession = PROFESSIONS.find(p => p.id === selectedProfessionId);
    if (!profession) return;

    setIsProcessing(true);
    setStep(AppStep.PROCESSING);
    setError(null);

    try {
      const generatedImageUri = await transformImage(
        sourceImage.base64,
        sourceImage.mimeType,
        profession.prompt
      );
      setResultImage(generatedImageUri);
      setStep(AppStep.RESULT);
    } catch (err: any) {
      console.error(err);
      setError("Üzgünüz, bir hata oluştu. Lütfen tekrar deneyin veya farklı bir fotoğraf kullanın.");
      setStep(AppStep.SELECT_PROFESSION);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setSourceImage(null);
    setResultImage(null);
    setSelectedProfessionId(null);
    setStep(AppStep.UPLOAD);
    setError(null);
  };

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `meslekai-${selectedProfessionId}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header />
      
      {isProcessing && <LoadingScreen status="Yapay zeka fotoğrafınızı dönüştürüyor..." />}

      <main className="flex-1 flex flex-col p-4 md:p-8 max-w-7xl mx-auto w-full relative">
        
        {/* Step 1: Upload */}
        {step === AppStep.UPLOAD && (
          <div className="flex-1 flex items-center justify-center">
            <UploadArea onImageSelected={handleImageSelected} />
          </div>
        )}

        {/* Step 2: Select Profession */}
        {step === AppStep.SELECT_PROFESSION && sourceImage && (
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
              <button 
                onClick={handleReset}
                className="flex items-center text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Geri / Fotoğraf Değiştir
              </button>
              
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-600">
                    <img src={sourceImage.fullUri} alt="Source" className="w-full h-full object-cover" />
                 </div>
                 <span className="text-sm text-slate-300 hidden sm:block">Seçilen Fotoğraf</span>
              </div>
            </div>

            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-2">Meslek Seçin</h2>
              <p className="text-slate-400">Kendinizi hangi rolde görmek istersiniz?</p>
            </div>

            {error && (
              <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl flex items-center gap-3">
                <div className="bg-red-500 rounded-full p-1"><X className="w-4 h-4 text-white"/></div>
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
              {PROFESSIONS.map((profession) => (
                <ProfessionCard
                  key={profession.id}
                  profession={profession}
                  isSelected={selectedProfessionId === profession.id}
                  onClick={() => setSelectedProfessionId(profession.id)}
                />
              ))}
            </div>

            {/* Sticky Footer for Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900/80 backdrop-blur-lg border-t border-slate-800 z-40">
              <div className="max-w-7xl mx-auto flex justify-end">
                <button
                  onClick={handleGenerate}
                  disabled={!selectedProfessionId}
                  className={`
                    flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg
                    ${selectedProfessionId 
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-indigo-500/25 hover:scale-105 active:scale-95' 
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }
                  `}
                >
                  Dönüştür <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Result */}
        {step === AppStep.RESULT && resultImage && (
          <div className="flex-1 flex flex-col items-center animate-fade-in-up">
            <div className="w-full flex justify-between items-center mb-6">
               <button 
                  onClick={() => setStep(AppStep.SELECT_PROFESSION)}
                  className="flex items-center px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Meslek Seçimine Dön
                </button>
                <button 
                  onClick={handleReset}
                  className="flex items-center px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Yeni Fotoğraf
                </button>
            </div>

            <div className="relative w-full max-w-4xl bg-slate-800/30 rounded-3xl p-4 md:p-8 border border-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                
                {/* Before */}
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-400 uppercase tracking-wider ml-2">Önce</span>
                  <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-800 group">
                     {sourceImage && (
                       <img src={sourceImage.fullUri} alt="Original" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     )}
                  </div>
                </div>

                {/* After */}
                <div className="flex flex-col gap-2">
                   <span className="text-sm font-medium text-indigo-400 uppercase tracking-wider ml-2 flex items-center gap-2">
                      Sonuç <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded text-[10px]">AI Generated</span>
                   </span>
                   <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/10 group">
                      <img src={resultImage} alt="Result" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                   </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-indigo-50 hover:scale-105 transition-all shadow-xl"
                >
                  <Download className="w-5 h-5" />
                  Fotoğrafı İndir
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;