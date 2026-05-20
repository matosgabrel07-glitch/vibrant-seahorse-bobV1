"use client";

import React from 'react';
import { TrendingUp, DollarSign, Zap, Award, ArrowRight } from 'lucide-react';

export interface BusinessModel {
  id: string;
  title: string;
  description: string;
  investment: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  potential: string;
  margin: string;
  skillsNeeded: string[];
  howItWorks: string;
  exampleOffer: {
    hook: string;
    service: string;
    price: string;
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

  return (
    <div 
      onClick={() => onSelect(model)}
      className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border-2 text-left h-full flex flex-col justify-between ${
        isSelected 
          ? 'border-indigo-600 bg-indigo-50/50 shadow-lg shadow-indigo-100 dark:border-indigo-400 dark:bg-indigo-950/20 dark:shadow-none' 
          : 'border-gray-100 bg-white hover:border-indigo-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900'
      }`}
    >
      <div>
        <div className="flex justify-between items-start gap-2 mb-4">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor[model.difficulty]}`}>
            {model.difficulty}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400 flex items-center gap-1">
            <TrendingUp size={12} />
            {model.margin} Margem
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          {model.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {model.description}
        </p>

        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Investimento Inicial:</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">{model.investment}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Potencial Mensal:</span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">{model.potential}</span>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Habilidades Chave</p>
          <div className="flex flex-wrap gap-1.5">
            {model.skillsNeeded.map((skill, idx) => (
              <span key={idx} className="text-[11px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-indigo-600 dark:text-indigo-400 font-medium text-sm">
        <span>Simular este modelo</span>
        <ArrowRight size={16} className={`transition-transform ${isSelected ? 'translate-x-1' : ''}`} />
      </div>
    </div>
  );
};

export default OfferCard;