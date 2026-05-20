"use client";

import React, { useState } from 'react';
import { 
  CreditCard, 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock, 
  Plus, 
  Sparkles, 
  Flame,
  TrendingUp
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess } from '@/utils/toast';

interface CardsScreenProps {
  creditLimit: number;
  creditUsed: number;
}

const CardsScreen: React.FC<CardsScreenProps> = ({ creditLimit, creditUsed }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [showCardDetails, setShowCardDetails] = useState(false);

  const availableLimit = creditLimit - creditUsed;

  // Donut chart data
  const data = [
    { name: 'Limite Usado', value: creditUsed, color: '#00B0FF' },
    { name: 'Limite Disponível', value: availableLimit, color: '#00E676' },
  ];

  const handleBlockToggle = () => {
    setIsBlocked(!isBlocked);
    showSuccess(isBlocked ? 'Cartão desbloqueado com sucesso! 🔓' : 'Cartão bloqueado temporariamente! 🔒');
  };

  const handleRequestVirtualCard = () => {
    showSuccess('Seu novo cartão virtual premium foi gerado com sucesso! 💳');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Meus Cartões</h2>
        <p className="text-xs text-gray-400">Gerencie seus cartões físicos e virtuais com segurança máxima.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Card Container */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center bg-[#13131A] border border-white/5 rounded-3xl p-8 min-h-[320px]">
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className={`flip-card w-full max-w-[360px] h-[220px] cursor-pointer ${isFlipped ? 'flipped' : ''}`}
          >
            <div className="flip-card-inner w-full h-full relative duration-500">
              {/* Front Side */}
              <div className="flip-card-front absolute inset-0 bg-gradient-to-br from-[#1A1A24] to-[#0A0A0F] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-2xl">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <Flame className="text-[#00E676]" size={24} />
                    <span className="font-black text-sm tracking-tight text-white">NovaPay</span>
                  </div>
                  <span className="text-xs font-bold text-[#00E676] bg-[#00E676]/10 px-2 py-1 rounded-md">
                    BLACK
                  </span>
                </div>

                <div className="space-y-4">
                  <p className="text-lg font-mono tracking-widest text-white">
                    {showCardDetails ? '4532 7812 9012 3456' : '•••• •••• •••• 3456'}
                  </p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase font-bold">Titular</p>
                      <p className="text-xs font-bold text-white">JOÃO SILVA</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase font-bold">Validade</p>
                      <p className="text-xs font-bold text-white">12/29</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Back Side */}
              <div className="flip-card-back absolute inset-0 bg-gradient-to-br from-[#0A0A0F] to-[#1A1A24] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-2xl">
                <div className="w-full h-10 bg-black -mx-6 mt-2"></div>
                <div className="flex justify-between items-center mt-4">
                  <div className="bg-white/10 h-8 w-32 rounded px-2 flex items-center">
                    <span className="text-[10px] text-gray-400 font-mono">CVV: {showCardDetails ? '123' : '•••'}</span>
                  </div>
                  <span className="text-[10px] text-gray-500">NovaPay Premium Card</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-4">Clique no cartão para virar e ver o verso.</p>
        </div>

        {/* Limit Usage Donut Chart */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Limite de Crédito</h3>
            <div className="h-40 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <p className="text-[10px] text-gray-500 uppercase font-bold">Disponível</p>
                <p className="text-sm font-black text-[#00E676]">{formatCurrency(availableLimit)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-white/5">
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Limite Total:</span>
              <span className="font-bold text-white">{formatCurrency(creditLimit)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Limite Utilizado:</span>
              <span className="font-bold text-[#00B0FF]">{formatCurrency(creditUsed)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={handleBlockToggle}
          className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex items-center gap-3 transition-all"
        >
          <div className={`p-2.5 rounded-xl ${isBlocked ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
            {isBlocked ? <Lock size={18} /> : <Unlock size={18} />}
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-white">{isBlocked ? 'Desbloquear Cartão' : 'Bloquear Temporariamente'}</p>
            <p className="text-[10px] text-gray-500">Segurança em um clique</p>
          </div>
        </button>

        <button
          onClick={() => setShowCardDetails(!showCardDetails)}
          className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex items-center gap-3 transition-all"
        >
          <div className="p-2.5 bg-[#00B0FF]/10 text-[#00B0FF] rounded-xl">
            {showCardDetails ? <EyeOff size={18} /> : <Eye size={18} />}
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-white">{showCardDetails ? 'Ocultar Dados' : 'Ver Dados do Cartão'}</p>
            <p className="text-[10px] text-gray-500">Mostrar número e CVV</p>
          </div>
        </button>

        <button
          onClick={handleRequestVirtualCard}
          className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex items-center gap-3 transition-all"
        >
          <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl">
            <Plus size={18} />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-white">Criar Cartão Virtual</p>
            <p className="text-[10px] text-gray-500">Para compras online seguras</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default CardsScreen;