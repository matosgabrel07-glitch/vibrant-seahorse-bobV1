"use client";

import React, { useState } from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  Sparkles, 
  DollarSign, 
  ChevronRight,
  X,
  Calculator,
  ArrowDownLeft,
  Info,
  ShieldCheck
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface InvestmentsScreenProps {
  balance: number;
  investedBalance: number;
  onInvestSuccess: (amount: number) => void;
  onRedeemSuccess: (amount: number) => void;
}

const INVESTMENT_PRODUCTS = [
  { id: 'cdb', title: 'CDB Liquidez Diária', yield: '110% do CDI', minInvest: 100, risk: 'Baixo', rate: 0.118 },
  { id: 'tesouro', title: 'Tesouro Selic 2029', yield: 'Selic + 0,15%', minInvest: 150, risk: 'Muito Baixo', rate: 0.109 },
  { id: 'fundos', title: 'Fundo NovaPay Ações', yield: 'Histórico +24% a.a.', minInvest: 500, risk: 'Alto', rate: 0.24 },
];

const InvestmentsScreen: React.FC<InvestmentsScreenProps> = ({ 
  balance, 
  investedBalance, 
  onInvestSuccess,
  onRedeemSuccess
}) => {
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof INVESTMENT_PRODUCTS[0] | null>(null);
  const [investAmount, setInvestAmount] = useState('');
  const [redeemAmount, setRedeemAmount] = useState('');

  // Yield Simulator States
  const [simAmount, setSimAmount] = useState(1000);
  const [simMonths, setSimMonths] = useState(12);

  // Calculate simulated yield
  const selectedRate = 0.118; // CDB rate (11.8% a.y.)
  const monthlyRate = Math.pow(1 + selectedRate, 1 / 12) - 1;
  const simResultAstroPay = simAmount * Math.pow(1 + monthlyRate, simMonths);
  const simResultPoupanca = simAmount * Math.pow(1 + 0.005, simMonths); // Poupança ~6% a.y.

  // Dynamic chart data based on actual invested balance or simulator
  const getChartData = () => {
    if (investedBalance > 0) {
      // Show actual growth simulation based on current balance
      const monthlyYield = investedBalance * 0.0094; // ~11.8% a.y.
      return [
        { name: 'Atual', Patrimônio: investedBalance },
        { name: '1 Mês', Patrimônio: investedBalance + monthlyYield },
        { name: '2 Meses', Patrimônio: investedBalance + (monthlyYield * 2) },
        { name: '3 Meses', Patrimônio: investedBalance + (monthlyYield * 3) },
        { name: '6 Meses', Patrimônio: investedBalance + (monthlyYield * 6) },
        { name: '1 Ano', Patrimônio: investedBalance * 1.118 },
      ];
    } else {
      // Show simulator growth
      const simMonthlyRate = Math.pow(1 + selectedRate, 1 / 12) - 1;
      return [
        { name: 'Início', Patrimônio: simAmount },
        { name: '3 Meses', Patrimônio: simAmount * Math.pow(1 + simMonthlyRate, 3) },
        { name: '6 Meses', Patrimônio: simAmount * Math.pow(1 + simMonthlyRate, 6) },
        { name: '9 Meses', Patrimônio: simAmount * Math.pow(1 + simMonthlyRate, 9) },
        { name: '1 Ano', Patrimônio: simAmount * Math.pow(1 + simMonthlyRate, 12) },
      ];
    }
  };

  const handleInvestClick = (product: typeof INVESTMENT_PRODUCTS[0]) => {
    setSelectedProduct(product);
    setShowInvestModal(true);
  };

  const handleConfirmInvestment = () => {
    const amount = parseFloat(investAmount);
    if (isNaN(amount) || amount <= 0) {
      showError('Por favor, insira um valor válido.');
      return;
    }
    if (selectedProduct && amount < selectedProduct.minInvest) {
      showError(`O valor mínimo para este produto é de ${formatCurrency(selectedProduct.minInvest)}.`);
      return;
    }
    if (amount > balance) {
      showError('Saldo insuficiente para realizar este investimento.');
      return;
    }

    onInvestSuccess(amount);
    showSuccess(`Investimento de ${formatCurrency(amount)} realizado com sucesso.`);
    setShowInvestModal(false);
    setInvestAmount('');
  };

  const handleConfirmRedeem = () => {
    const amount = parseFloat(redeemAmount);
    if (isNaN(amount) || amount <= 0) {
      showError('Por favor, insira um valor válido.');
      return;
    }
    if (amount > investedBalance) {
      showError('Você não possui saldo investido suficiente para este resgate.');
      return;
    }

    onRedeemSuccess(amount);
    showSuccess(`Resgate de ${formatCurrency(amount)} realizado com sucesso.`);
    setShowRedeemModal(false);
    setRedeemAmount('');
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
        <div className="lg:col-span-2 bg-gradient-to-br from-[#0E221E] to-[#081613] border border-white/5 rounded-3xl p-6 flex flex-col justify-between min-h-[180px] relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#00F2C9]/5 rounded-full blur-[60px] pointer-events-none"></div>
          
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Investido</p>
            <h2 className="text-3xl font-black text-white mt-1">{formatCurrency(investedBalance)}</h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/5 mt-4">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
              <ArrowUpRight size={16} />
              <span>Rendimento estimado de +1,24% ao mês</span>
            </div>
            
            {investedBalance > 0 && (
              <button
                onClick={() => setShowRedeemModal(true)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white transition-all flex items-center gap-1.5 self-start sm:self-auto"
              >
                <ArrowDownLeft size={14} />
                Resgatar Saldo
              </button>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-[#0E1E1B] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Perfil de Investidor</h3>
            <p className="text-sm font-bold text-white">Moderado</p>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              Seu portfólio está focado em segurança com liquidez diária e proteção de capital.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-gray-500 pt-4 border-t border-white/5 mt-4">
            <ShieldCheck size={12} className="text-[#00F2C9]" />
            <span>Garantido pelo FGC</span>
          </div>
        </div>
      </div>

      {/* Interactive Yield Simulator & Growth Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Growth Chart */}
        <div className="lg:col-span-2 bg-[#0E1E1B] border border-white/5 rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                {investedBalance > 0 ? 'Evolução do seu Patrimônio' : 'Simulação de Crescimento'}
              </h3>
              <p className="text-xs text-gray-500">Projeção de rendimento com base na taxa CDI atual</p>
            </div>
            <span className="text-xs font-bold text-[#00F2C9] bg-[#00F2C9]/10 px-2.5 py-1 rounded-lg">
              110% CDI
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={getChartData()}>
                <defs>
                  <linearGradient id="colorPatrimonio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F2C9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00F2C9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} />
                <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0E1E1B', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: '#9CA3AF', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="Patrimônio" stroke="#00F2C9" strokeWidth={2} fillOpacity={1} fill="url(#colorPatrimonio)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Yield Simulator Widget */}
        <div className="bg-[#0E1E1B] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calculator size={16} className="text-[#00F2C9]" />
              Simulador de Rendimento
            </h3>
            <p className="text-xs text-gray-500 mb-4">Compare com a poupança tradicional</p>

            <div className="space-y-4">
              {/* Amount Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Valor Inicial:</span>
                  <span className="font-bold text-white">{formatCurrency(simAmount)}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="50000" 
                  step="100"
                  value={simAmount}
                  onChange={(e) => setSimAmount(Number(e.target.value))}
                  className="w-full accent-[#00F2C9] bg-white/5 h-1 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Months Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Prazo:</span>
                  <span className="font-bold text-white">{simMonths} meses</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="60" 
                  step="1"
                  value={simMonths}
                  onChange={(e) => setSimMonths(Number(e.target.value))}
                  className="w-full accent-[#00F2C9] bg-white/5 h-1 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Comparison Results */}
          <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">No AstroPay:</span>
              <span className="font-black text-[#00F2C9]">{formatCurrency(simResultAstroPay)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">Na Poupança:</span>
              <span className="font-bold text-gray-400">{formatCurrency(simResultPoupanca)}</span>
            </div>
            <div className="p-2.5 bg-[#05120F] rounded-xl text-center text-[10px] text-emerald-400 font-bold">
              Você ganha +{formatCurrency(simResultAstroPay - simResultPoupanca)} a mais!
            </div>
          </div>
        </div>
      </div>

      {/* Investment Products */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Produtos Disponíveis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {INVESTMENT_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#0E1E1B] border border-white/5 rounded-3xl p-6 flex flex-col justify-between h-full hover:border-[#00F2C9]/20 transition-all">
              <div>
                <span className="text-[10px] font-bold px-2 py-1 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full">
                  Risco {product.risk}
                </span>
                <h4 className="text-sm font-bold text-white mt-3">{product.title}</h4>
                <p className="text-xs text-gray-500 mt-1">Rentabilidade: <strong className="text-white">{product.yield}</strong></p>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-gray-500 uppercase font-bold">Mínimo</p>
                  <p className="text-xs font-bold text-white">{formatCurrency(product.minInvest)}</p>
                </div>
                <button
                  onClick={() => handleInvestClick(product)}
                  className="p-2 bg-[#00F2C9] text-[#05120F] rounded-xl hover:scale-105 transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Investment Modal */}
      {showInvestModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0E1E1B] border border-white/10 rounded-3xl max-w-md w-full p-6 relative overflow-hidden">
            <button 
              onClick={() => setShowInvestModal(false)}
              className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            <div className="text-center pb-6 border-b border-white/5">
              <div className="inline-flex p-3 bg-[#00F2C9]/10 text-[#00F2C9] rounded-2xl mb-3">
                <TrendingUp size={24} />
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
                    className="w-full pl-10 pr-4 py-3 bg-[#05120F] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                  />
                </div>
                <p className="text-[10px] text-gray-500">Saldo disponível para investir: {formatCurrency(balance)}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-3">
              <button
                onClick={handleConfirmInvestment}
                className="flex-1 py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all"
              >
                Confirmar Investimento
              </button>
              <button
                onClick={() => setShowInvestModal(false)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Redeem Modal */}
      {showRedeemModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0E1E1B] border border-white/10 rounded-3xl max-w-md w-full p-6 relative overflow-hidden">
            <button 
              onClick={() => setShowRedeemModal(false)}
              className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            <div className="text-center pb-6 border-b border-white/5">
              <div className="inline-flex p-3 bg-[#00F2C9]/10 text-[#00F2C9] rounded-2xl mb-3">
                <ArrowDownLeft size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Resgatar Investimento</h3>
              <p className="text-xs text-gray-500">O saldo resgatado voltará imediatamente para sua conta corrente.</p>
            </div>

            <div className="py-6 space-y-4 text-sm">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Valor a Resgatar</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400 font-bold text-sm">R$</span>
                  <input
                    type="number"
                    value={redeemAmount}
                    onChange={(e) => setRedeemAmount(e.target.value)}
                    placeholder="0,00"
                    className="w-full pl-10 pr-4 py-3 bg-[#05120F] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                  />
                </div>
                <p className="text-[10px] text-gray-500">Saldo total investido: {formatCurrency(investedBalance)}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-3">
              <button
                onClick={handleConfirmRedeem}
                className="flex-1 py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all"
              >
                Confirmar Resgate
              </button>
              <button
                onClick={() => setShowRedeemModal(false)}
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