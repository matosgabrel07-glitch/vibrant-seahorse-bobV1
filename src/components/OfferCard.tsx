"use client";

import React from 'react';
import { TrendingUp, Zap, ArrowRight, Flame } from 'lucide-react';

export interface BusinessModel {
  id: string;
  title: string;
  description: string;
  investment: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  potential: string;
  margin: string;
  aggressiveness: 'Moderado' | 'Agressivo' | 'Ultra-Agressivo 🔥';
  skillsNeeded: string[];
  howItWorks: string;
  exampleOffer: {
    hook: string;
    service: string;
    price: string;
    aggressiveHook?: string;
  };
}

interface OfferCardProps {
  model: BusinessModel;
  onSelect: (model: BusinessModel) => void;
  isSelected: boolean;
}

const OfferCard: React.FC<OfferCardProps> = ({ model, onSelect, isSelected }) => {
  const difficultyColor = {
    Fácil: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    Médio: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    Difícil: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
  };

  const aggColor = {
    'Moderado': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'Agressivo': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    'Ultra-Agressivo 🔥': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 font-bold animate-pulse',
  };

  return (
    <div 
      onClick={() => onSelect(model)}
      className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border-2 text-left h-full flex flex-col justify-between ${
        isSelected 
          ? 'border-red-600 bg-red-50/50 shadow-lg shadow-red-100 dark:border-red-500 dark:bg-red-950/10 dark:shadow-none' 
          : 'border-gray-100 bg-white hover:border-red-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900'
      }`}
    >
      <div>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${difficultyColor[model.difficulty]}`}>
            {model.difficulty}
          </span>
          <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${aggColor[model.aggressiveness]}`}>
            {model.aggressiveness}
          </span>
          <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400 flex items-center gap-1">
            <TrendingUp size={10} />
            {model.margin} Margem
          </span>
        </div>

        <h3 className="text-lg font-black text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          {model.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 text-xs mb-4 line-clamp-3">
          {model.description}
        </p>

        <div className="space-y-2 mb-6 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-900">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Investimento:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{model.investment}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Potencial de Ganho:</span>
            <span className="font-bold text-red-600 dark:text-red-400">{model.potential}</span>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Habilidades Necessárias</p>
          <div className="flex flex-wrap gap-1">
            {model.skillsNeeded.map((skill, idx) => (
              <span key={idx} className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-red-600 dark:text-red-400 font-bold text-xs">
        <span>Simular Oferta Agressiva</span>
        <ArrowRight size={14} className={`transition-transform ${isSelected ? 'translate-x-1' : ''}`} />
      </div>
    </div>
  );
};

export default OfferCard;