import React from 'react';
import { Glasses } from 'lucide-react';

interface SeniorToggleProps {
  isSeniorMode: boolean;
  toggle: () => void;
}

export const SeniorToggle: React.FC<SeniorToggleProps> = ({ isSeniorMode, toggle }) => {
  return (
    <button
      onClick={toggle}
      className={`
        relative flex items-center justify-center transition-all duration-300 shadow-md
        ${isSeniorMode ? 'bg-teal-700 text-white p-4 scale-110' : 'bg-white text-teal-600 p-2'}
        rounded-full border-2 border-teal-100 hover:bg-teal-50
      `}
      aria-label="Ativar Modo Sênior"
    >
      <Glasses size={isSeniorMode ? 32 : 24} />
      {isSeniorMode && <span className="ml-2 font-bold text-lg">Modo Vovô Ativo</span>}
      
      {/* Decorative shadow element requested in prompt */}
      <div className="absolute -bottom-1 -right-1 w-full h-full bg-teal-900/10 rounded-full -z-10 blur-sm"></div>
    </button>
  );
};
