import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface UploadAreaProps {
  onImageSelected: (base64: string, mimeType: string) => void;
}

const UploadArea: React.FC<UploadAreaProps> = ({ onImageSelected }) => {
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Lütfen geçerli bir resim dosyası (JPG, PNG) yükleyin.');
      return;
    }
    
    // Validate size (max 5MB approx)
    if (file.size > 5 * 1024 * 1024) {
      setError('Dosya boyutu çok büyük. Lütfen 5MB altı bir resim seçin.');
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Extract clean Base64 and MimeType
      // result looks like "data:image/jpeg;base64,......"
      const [header, base64Data] = result.split(',');
      const mimeType = header.split(':')[1].split(';')[0];
      
      onImageSelected(base64Data, mimeType);
    };
    reader.readAsDataURL(file);
  }, [onImageSelected]);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto animate-fade-in-up">
      <div 
        className={`
          relative border-2 border-dashed rounded-3xl p-10 text-center transition-all duration-300
          flex flex-col items-center justify-center min-h-[300px] cursor-pointer
          ${isDragging 
            ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]' 
            : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800/50 hover:border-slate-600'
          }
        `}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => document.getElementById('fileInput')?.click()}
      >
        <input 
          type="file" 
          id="fileInput" 
          className="hidden" 
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFile(e.target.files[0]);
            }
          }}
        />

        <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6 shadow-inner border border-slate-700">
          <Upload className={`w-10 h-10 ${isDragging ? 'text-indigo-400' : 'text-slate-400'}`} />
        </div>

        <h3 className="text-xl font-semibold text-white mb-2">
          Fotoğraf Yükle
        </h3>
        <p className="text-slate-400 max-w-xs mx-auto mb-6">
          Dosyayı buraya sürükleyin veya seçmek için tıklayın.
          <br/><span className="text-xs text-slate-500">(JPG, PNG - Max 5MB)</span>
        </p>

        {error && (
          <div className="absolute bottom-4 left-0 right-0 mx-auto w-max max-w-[90%] flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-start gap-3 bg-indigo-500/5 border border-indigo-500/10 p-4 rounded-xl">
        <ImageIcon className="w-5 h-5 text-indigo-400 mt-0.5 shrink-0" />
        <p className="text-sm text-indigo-200/70">
          <strong>İpucu:</strong> En iyi sonuçlar için, yüzün net göründüğü, iyi aydınlatılmış bir portre fotoğrafı kullanın.
        </p>
      </div>
    </div>
  );
};

export default UploadArea;