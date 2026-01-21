
import React from 'react';
import { Volume2 } from 'lucide-react';

interface VoiceButtonProps {
  text: string;
  label?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'normal' | 'fab' | 'outline';
}

const VoiceButton: React.FC<VoiceButtonProps> = ({ text, label, onClick, className = "", variant = "normal" }) => {
  const speak = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'bn-BD';
    window.speechSynthesis.speak(utterance);
    if (onClick) onClick();
  };

  if (variant === 'fab') {
    return (
      <button onClick={speak} className={`${className} hover:scale-110 transition-transform`}>
        <Volume2 size={24} />
      </button>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {label && <span className="text-sm font-medium">{label}</span>}
      <button 
        type="button"
        onClick={speak} 
        className="p-1.5 rounded-full bg-green-100 text-green-700 hover:bg-green-200"
        title="মুখে শুনুন"
      >
        <Volume2 size={16} />
      </button>
    </div>
  );
};

export default VoiceButton;
