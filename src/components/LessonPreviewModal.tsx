import React from 'react';

interface PreviewProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
  content?: string; // Propiedad opcional
}

export const LessonPreviewModal = ({ isOpen, onClose, videoUrl, title, content }: PreviewProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4">
      <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        
        <div className="p-4 flex justify-between items-center border-b">
          <h3 className="font-black text-lg">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-black">Cerrar</button>
        </div>

        <div className="overflow-y-auto">
          {videoUrl && (
            <div className="aspect-video w-full">
              <iframe src={videoUrl} className="w-full h-full" allowFullScreen />
            </div>
          )}

          <div className="p-6">
            <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-line">
              {content || <p className="text-slate-400 italic">Esta lección no tiene contenido adicional.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};