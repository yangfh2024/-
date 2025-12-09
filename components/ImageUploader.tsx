import React, { useRef } from 'react';
import { Upload, Camera, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File, base64: string, preview: string) => void;
  selectedImage: string | null;
  onClear: () => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage, onClear, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      onImageSelect(file, result, result);
    };
    reader.readAsDataURL(file);
  };

  const triggerSelect = () => {
    fileInputRef.current?.click();
  };

  if (selectedImage) {
    return (
      <div className="relative w-full max-w-md mx-auto mb-8 animate-fade-in">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-green-900/10 border-4 border-white aspect-[4/3] group">
          <img 
            src={selectedImage} 
            alt="Selected plant" 
            className="w-full h-full object-cover"
          />
          {!isLoading && (
            <button
              onClick={onClear}
              className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-sm"
              aria-label="Remove image"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        ref={fileInputRef}
        className="hidden"
      />
      
      <div 
        onClick={triggerSelect}
        className="
          flex flex-col items-center justify-center 
          w-full aspect-[4/3] 
          border-3 border-dashed border-emerald-300 hover:border-emerald-500 
          rounded-2xl 
          bg-white/50 hover:bg-white/80 
          cursor-pointer transition-all duration-300 ease-in-out
          group
        "
      >
        <div className="bg-emerald-100 group-hover:bg-emerald-200 p-4 rounded-full mb-4 transition-colors duration-300">
          <Camera className="w-8 h-8 text-emerald-600" />
        </div>
        <p className="text-lg font-semibold text-emerald-800 mb-1">点击上传图片</p>
        <p className="text-sm text-emerald-600/70">支持 JPG, PNG 格式</p>
      </div>
    </div>
  );
};

export default ImageUploader;
