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
  TrendingUp,
  Sliders,
  ShieldCheck,
  Copy,
  Check,
  Smartphone,
  Globe,
  ShoppingBag,
  Award
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess } from '@/utils/toast';

interface CardsScreenProps {
  userName: string;
  balance: number;
}

const CardsScreen: React.FC<CardsScreenProps> = ({ userName, balance }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [copiedText, setCopiedText] = useState<'number' | 'cvv' | null>(null);

  // Card Settings Toggles
  const [contactless, setContactless] = useState(true);
  const [international, setInternational] = useState(true);
  const [onlinePurchases, setOnlinePurchases] = useState(true);
  const [dailyLimit, setDailyLimit] = useState(1000);

  // Donut chart data representing the pre-paid balance
  const data = [
    { name: 'Saldo Disponível', value: balance > 0 ? balance : 0.01, color: '#00F2C9' },
  ];

  const handleBlockToggle = () => {
    setIsBlocked(!isBlocked);
    showSuccess(isBlocked ? 'Cartão desbloqueado com sucesso! 🔓' : 'Cartão bloqueado temporariamente! 🔒');
  };

  const handleCopy = (text: string, type: 'number' | 'cvv') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    showSuccess(`${type === 'number' ? 'Número do cartão' : 'CVV'} copiado! 📋`);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Meus Cartões</h2>
        <p className="text-xs text-gray-400">Gerencie seus cartões físicos e virtuais com segurança máxima e controle de limites.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Card Container */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center bg-[#13131A] border border-white/5 rounded-3xl p-8 min-h-[320px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#00F2C9]/5 rounded-full blur-[60px] pointer-events-none"></div>
          
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className={`flip-card w-full max-w-[360px] h-[220px] cursor-pointer ${isFlipped ? 'flipped' : ''}`}
          >
            <div className="flip-card-inner w-full h-full relative duration-500">
              {/* Front Side */}
              <div className="flip-card-front absolute inset-0 bg-gradient-to-br from-[#1A1A24] to-[#0A0A0F] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-2xl">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <Flame className="text-[#00F2C9]" size={24} />
                    <span className="font-black text-sm tracking-tight text-white">AstroPay</span>
                  </div>
                  <span className="text-xs font-bold text-[#00F2C9] bg-[#00F2C9]/10 px-2.5 py-1 rounded-md">
                    PRÉ-PAGO
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-mono tracking-widest text-white">
                      {showCardDetails ? '4532 7812 9012 3456' : '•••• •••• •••• 3456'}
                    </p>
                    {showCardDetails && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleCopy('4532781290123456', 'number'); }}
                        className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                      >
                        {copiedText === 'number' ? <Check size={12} className="text-[#00F2C9]" /> : <Copy size={12} />}
                      </button>
                    )}
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase font-bold">Titular</p>
                      <p className="text-xs font-bold text-white truncate max-w-[180px]">{userName.toUpperCase()}</p>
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
                  <div className="bg-white/10 h-8 w-32 rounded px-2 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 font-mono">CVV: {showCardDetails ? '123' : '•••'}</span>
                    {showCardDetails && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleCopy('123', 'cvv'); }}
                        className="p-1 text-gray-400 hover:text-white transition-colors"
                      >
                        {copiedText === 'cvv' ? <Check size={10} className="text-[#00F2C9]" /> : <Copy size={10} />}
                      </button>
                    )}
                  </div>
                  <span className="text-[10px] text-gray-500">AstroPay Premium Card</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-4">Clique no cartão para virar e ver o verso.</p>
        </div>

        {/* Limit Usage Donut Chart */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Saldo do Cartão</h3>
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
                <p className="text-sm font-black text-[#00F2C9]">{formatCurrency(balance)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-white/5">
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Tipo de Cartão:</span>
              <span className="font-bold text-white">Pré-pago Internacional</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Saldo Vinculado:</span>
              <span className="font-bold text-[#00F2C9]">{formatCurrency(balance)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
      </div>

      {/* Professional Additions: Limits & Security Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Security Toggles */}
        <div className="lg:col-span-2 bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders size={16} className="text-[#00F2C9]" />
            Configurações de Segurança
          </h3>

          <div className="divide-y divide-white/5">
            {/* Contactless */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-xl text-gray-400">
                  <Smartphone size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Pagamento por Aproximação (NFC)</p>
                  <p className="text-[10px] text-gray-500">Permitir pagamentos sem inserir o cartão</p>
                </div>
              </div>
              <button
                onClick={() => { setContactless(!contactless); showSuccess(`Pagamento por aproximação ${!contactless ? 'ativado' : 'desativado'}.`); }}
                className={`w-10 h-6 rounded-full transition-colors relative ${contactless ? 'bg-[#00F2C9]' : 'bg-gray-700'}`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-[#0A0A0F] rounded-full transition-transform ${contactless ? 'translate-x-4' : ''}`}></span>
              </button>
            </div>

            {/* International */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-xl text-gray-400">
                  <Globe size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Compras Internacionais</p>
                  <p className="text-[10px] text-gray-500">Permitir transações fora do Brasil</p>
                </div>
              </div>
              <button
                onClick={() => { setInternational(!international); showSuccess(`Compras internacionais ${!international ? 'ativadas' : 'desativadas'}.`); }}
                className={`w-10 h-6 rounded-full transition-colors relative ${international ? 'bg-[#00F2C9]' : 'bg-gray-700'}`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-[#0A0A0F] rounded-full transition-transform ${international ? 'translate-x-4' : ''}`}></span>
              </button>
            </div>

            {/* Online Purchases */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-xl text-gray-400">
                  <ShoppingBag size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Compras Online</p>
                  <p className="text-[10px] text-gray-500">Permitir transações em e-commerce e apps</p>
                </div>
              </div>
              <button
                onClick={() => { setOnlinePurchases(!onlinePurchases); showSuccess(`Compras online ${!onlinePurchases ? 'ativadas' : 'desativadas'}.`); }}
                className={`w-10 h-6 rounded-full transition-colors relative ${onlinePurchases ? 'bg-[#00F2C9]' : 'bg-gray-700'}`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-[#0A0A0F] rounded-full transition-transform ${onlinePurchases ? 'translate-x-4' : ''}`}></span>
              </button>
            </div>
          </div>
        </div>

        {/* Daily Limit Slider */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#00F2C9]" />
              Limite Diário de Gastos
            </h3>
            <p className="text-xs text-gray-500">Defina um teto diário para evitar fraudes e controlar despesas.</p>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Limite Atual:</span>
                <span className="font-black text-[#00F2C9]">{formatCurrency(dailyLimit)}</span>
              </div>
              <input 
                type="range" 
                min="100" 
                max="10000" 
                step="100"
                value={dailyLimit}
                onChange={(e) => setDailyLimit(Number(e.target.value))}
                className="w-full accent-[#00F2C9] bg-white/5 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 mt-4">
            <button 
              onClick={() => showSuccess('Limite diário atualizado com sucesso! 💾')}
              className="w-full py-2.5 bg-[#00F2C9]/10 hover:bg-[#00F2C9]/20 border border-[#00F2C9]/20 rounded-xl text-xs font-bold text-[#00F2C9] transition-all"
            >
              Salvar Limite
            </button>
          </div>
        </div>
      </div>

      {/* Card Benefits Section */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
          <Award size={16} className="text-[#00F2C9]" />
          Benefícios do seu Cartão AstroPay
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#0A1715] border border-white/5 rounded-2xl p-4">
            <p className="text-xs font-bold text-white">Zero IOF</p>
            <p className="text-[10px] text-gray-500 mt-1">Economize em todas as suas compras internacionais.</p>
          </div>
          <div className="bg-[#0A1715] border border-white/5 rounded-2xl p-4">
            <p className="text-xs font-bold text-white">Cashback AstroPoints</p>
            <p className="text-[10px] text-gray-500 mt-1">Acumule pontos a cada compra e troque por saldo.</p>
          </div>
          <div className="bg-[#0A1715] border border-white/5 rounded-2xl p-4">
            <p className="text-xs font-bold text-white">Segurança Dinâmica</p>
            <p className="text-[10px] text-gray-500 mt-1">Bloqueio instantâneo e controle total de limites pelo app.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardsScreen;