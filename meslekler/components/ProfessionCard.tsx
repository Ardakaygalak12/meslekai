import React from 'react';
import { Profession } from '../types';
import * as LucideIcons from 'lucide-react';

interface ProfessionCardProps {
  profession: Profession;
  isSelected: boolean;
  onClick: () => void;
}

const ProfessionCard: React.FC<ProfessionCardProps> = ({ profession, isSelected, onClick }) => {
  // Dynamically retrieve the icon component
  const IconComponent = (LucideIcons as any)[profession.icon] || LucideIcons.Briefcase;

  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 text-left w-full h-full border
        ${isSelected 
          ? 'bg-slate-800 border-indigo-500 ring-2 ring-indigo-500/50 shadow-lg shadow-indigo-500/20' 
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-600 hover:bg-slate-800'
        }
      `}
    >
      <div className={`absolute top-0 right-0 p-20 rounded-full blur-3xl opacity-10 transition-colors duration-300 ${profession.color.replace('bg-', 'bg-')}`}></div>
      
      <div className="relative z-10 flex flex-col h-full justify-between gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${profession.color} text-white shadow-lg`}>
          <IconComponent className="w-6 h-6" />
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">
            {profession.title}
          </h3>
          <p className="text-sm text-slate-400 line-clamp-2">
            {profession.description}
          </p>
        </div>
      </div>
    </button>
  );
};

export default ProfessionCard;