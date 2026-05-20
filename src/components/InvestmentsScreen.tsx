"use client";

import React, { useState } from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  Sparkles, 
  DollarSign, 
  ChevronRight,
  X
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface InvestmentsScreenProps {
  balance: number;
  investedBalance: number;
  onInvestSuccess: (amount: number) => void;
}

const INVESTMENT_PRODUCTS = [
  { id: 'cdb', title: 'CDB Liquidez Diária', yield: '110% do CDI', minInvest: 'R$ 100,00', risk: 'Baixo' },
  { id: 'tesouro', title: 'Tesouro Selic 2029', yield: 'Selic + 0,15%', minInvest: 'R$ 150,00', risk: 'Muito Baixo' },
  { id: 'fundos', title: 'Fundo NovaPay Ações', yield: 'Histórico +24% a.a.', minInvest: 'R$ 500,00', risk: 'Alto' },
];

const InvestmentsScreen: React.FC<InvestmentsScreenProps> = ({ 
  balance, 
  investedBalance, 
  onInvestSuccess 
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof INVESTMENT_PRODUCTS[0] | null>(null);
  const [investAmount, setInvestAmount] = useState('');

  // Growth chart data
  const chartData = [
    { name: 'Jan', Patrimônio: 10000 },
    { name: 'Fev', Patrimônio: 10500 },
    { name: 'Mar', Patrimônio: 11200 },
    { name: 'Abr', Patrimônio: 11800 },
    { name: 'Mai', Patrimônio: 12450 },
  ];

  const handleInvestClick = (product: typeof INVESTMENT_PRODUCTS[0]) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleConfirmInvestment = () => {
    const amount = parseFloat(investAmount);
    if (isNaN(amount) || amount <= 0) {
      showError('Por favor, insira um valor válido.');
      return;
    }
    if (amount > balance) {
      showError('Saldo insuficiente para realizar este investimento.');
      return;
    }

    onInvestSuccess(amount);
    showSuccess(`Investimento de ${formatCurrency(amount)} realizado com sucesso no ${selectedProduct?.title}! 🚀`);
    setShowModal(false);
    setInvestAmount('');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Investimentos Premium</h2>
        <p className="text-xs text-gray-400">Faça seu patrimônio crescer com as melhores taxas do mercado.</p>
      </div>

      {/* Invested Balance Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-[#13131A] to-[#1A1A26] border border-white/5 rounded-3xl p-6 flex flex-col justify-between min-h-[180px]">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Investido</p>
            <h2 className="text-3xl font-black text-white mt-1">{formatCurrency(investedBalance)}</h2>
          </div>

          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold pt-4 border-t border-white/5">
            <ArrowUpRight size={16} />
            <span>Rendimento de +1,24% este mês (+{formatCurrency(investedBalance * 0.0124)})</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Perfil de Investidor</h3>
          <div className="space-y-2">
            <p className="text-sm font-bold text-white">Moderado</p>
            <p className="text-xs text-gray-500">Seu portfólio está focado em segurança com liquidez diária.</p>
          </div>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Evolução do Patrimônio</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPatrimonio" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00B0FF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00B0FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#13131A', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                labelStyle={{ color: '#9CA3AF', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="Patrimônio" stroke="#00B0FF" strokeWidth={2} fillOpacity={1} fill="url(#colorPatrimonio)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Investment Products */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Produtos Disponíveis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {INVESTMENT_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col justify-between h-full">
              <div>
                <span className="text-[10px] font-bold px-2 py-1 bg-[#00B0FF]/10 text-[#00B0FF] rounded-full">
                  Risco {product.risk}
                </span>
                <h4 className="text-sm font-bold text-white mt-3">{product.title}</h4>
                <p className="text-xs text-gray-500 mt-1">Rentabilidade: <strong className="text-white">{product.yield}</strong></p>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-gray-500 uppercase font-bold">Mínimo</p>
                  <p className="text-xs font-bold text-white">{product.minInvest}</p>
                </div>
                <button
                  onClick={() => handleInvestClick(product)}
                  className="p-2 bg-[#00E676] text-[#0A0A0F] rounded-xl hover:scale-105 transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Investment Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#13131A] border border-white/10 rounded-3xl max-w-md w-full p-6 relative overflow-hidden">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            <div className="text-center pb-6 border-b border-white/5">
              <div className="inline-flex p-3 bg-gradient-primary rounded-2xl mb-3">
                <TrendingUp className="text-[#0A0A0F]" size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Investir no {selectedProduct.title}</h3>
              <p className="text-xs text-gray-500">Rentabilidade estimada: {selectedProduct.yield}</p>
            </div>

            <div className="py-6 space-y-4 text-sm">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Valor a Investir</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400 font-bold text-sm">R$</span>
                  <input
                    type="number"
                    value={investAmount}
                    onChange={(e) => setInvestAmount(e.target.value)}
                    placeholder="0,00"
                    className="w-full pl-10 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
                  />
                </div>
                <p className="text-[10px] text-gray-500">Saldo disponível para investir: {formatCurrency(balance)}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-3">
              <button
                onClick={handleConfirmInvestment}
                className="flex-1 py-3 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all"
              >
                Confirmar Investimento
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentsScreen;