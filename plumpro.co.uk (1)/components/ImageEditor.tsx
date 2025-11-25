import React, { useState, useRef } from 'react';
import { generateImageEdit } from '../services/gemini';
import { Camera, Wand2, Upload, X } from 'lucide-react';

const ImageEditor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Gemini requires base64 without prefix
        setImage(base64String.split(',')[1]); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image || !prompt) return;
    setIsProcessing(true);
    const result = await generateImageEdit(image, prompt);
    if (result) {
      setImage(result);
    } else {
      alert("Failed to generate image. Try a different prompt.");
    }
    setIsProcessing(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-50 bg-white text-indigo-600 p-4 rounded-full shadow-xl border border-indigo-100 hover:bg-indigo-50 transition"
        title="AI Image Tool"
      >
        <Camera size={28} />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <Wand2 className="text-indigo-500" /> AI Style Preview
        </h2>
        <p className="text-gray-500 text-sm mb-6">Upload a photo of your bathroom or piping issue and use AI to visualize changes (e.g., "Make the tiles blue", "Remove the rust").</p>

        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-xl h-64 flex flex-col items-center justify-center bg-gray-50 overflow-hidden relative">
             {image ? (
               <img src={`data:image/jpeg;base64,${image}`} alt="Preview" className="w-full h-full object-contain" />
             ) : (
               <div className="text-center p-4">
                 <Upload className="mx-auto h-12 w-12 text-gray-400" />
                 <p className="mt-2 text-sm text-gray-500">Click to upload image</p>
               </div>
             )}
             <input 
               type="file" 
               accept="image/*"
               className="absolute inset-0 opacity-0 cursor-pointer"
               onChange={handleFileChange}
               ref={fileInputRef}
             />
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., Add a vintage filter..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleGenerate}
              disabled={!image || !prompt || isProcessing}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Wand2 size={18} />
              )}
              Edit
            </button>
          </div>
          
          {image && (
            <button 
              onClick={() => { setImage(null); setPrompt(''); if(fileInputRef.current) fileInputRef.current.value = ''; }}
              className="text-sm text-red-500 hover:underline w-full text-center"
            >
              Clear & Start Over
            </button>
          )}
        </div>
        <div className="mt-4 text-xs text-center text-gray-400">Powered by Gemini 2.5 Flash Image</div>
      </div>
    </div>
  );
};

export default ImageEditor;