"use client";

import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ArrowLeftRight, 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  Plus, 
  QrCode,
  Sparkles,
  ChevronRight,
  Info,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
  Gift,
  Link2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Transaction, formatCurrency, formatDate } from '@/utils/mockData';
import { showSuccess } from '@/utils/toast';

interface DashboardScreenProps {
  balance: number;
  blockedBalance: number;
  transactions: Transaction[];
  setCurrentTab: (tab: string) => void;
  onQuickAction: (action: string) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({
  balance,
  blockedBalance,
  transactions,
  setCurrentTab,
  onQuickAction
}) => {
  // Set showBalance to false by default so it starts hidden
  const [showBalance, setShowBalance] = useState(false);

  // Calculate monthly summary
  const recentTransactions = transactions.slice(0, 5);

  // Chart data preparation (last 7 days of transactions)
  const chartData = [
    { name: 'Seg', Gastos: 120 },
    { name: 'Ter', Gastos: 340 },
    { name: 'Qua', Gastos: 89 },
    { name: 'Qui', Gastos: 210 },
    { name: 'Sex', Gastos: 450 },
    { name: 'Sáb', Gastos: 180 },
    { name: 'Dom', Gastos: 95 },
  ];

  const categoryColors: Record<string, string> = {
    Alimentação: 'bg-amber-500/10 text-amber-400',
    Transporte: 'bg-blue-500/10 text-blue-400',
    Lazer: 'bg-purple-500/10 text-purple-400',
    Serviços: 'bg-pink-500/10 text-pink-400',
    Salário: 'bg-emerald-500/10 text-emerald-400',
    Investimento: 'bg-cyan-500/10 text-cyan-400',
    Outros: 'bg-gray-500/10 text-gray-400',
  };

  return (
    <div className="space-y-6 text-left">
      {/* AstroPay Premium Hero Section */}
      <div className="bg-gradient-to-b from-[#0E221E] to-[#081613] border border-white/5 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        {/* Background decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00F2C9]/5 rounded-full blur-[80px] pointer-events-none"></div>

        {/* Top Row: Profile Initials, Promo Pill & Eye Toggle */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#142B26] border border-white/10 flex items-center justify-center text-sm font-bold text-[#00F2C9] shadow-inner">
              JS
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Conta Premium</span>
              <h3 className="text-xs font-bold text-white">João Silva</h3>
            </div>
          </div>
          
          <div className="flex items-center gap-2.5">
            <button 
              onClick={() => showSuccess('Você resgatou seu bônus de 5 USD! 💵')}
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#00F2C9]/10 to-[#00B0FF]/10 hover:from-[#00F2C9]/20 hover:to-[#00B0FF]/20 border border-[#00F2C9]/20 hover:border-[#00F2C9]/40 rounded-xl text-xs font-bold text-[#00F2C9] transition-all shadow-lg"
            >
              <Gift size={14} />
              Ganhe 5 USD
            </button>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-gray-300 hover:text-white transition-all"
            >
              {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Main Balance Display */}
        <div className="mb-8">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs font-semibold tracking-wider uppercase">
            <span>Saldo Total Consolidado</span>
            <Info size={14} className="text-gray-500 hover:text-white cursor-pointer transition-colors" onClick={() => showSuccess('Este é o saldo consolidado de todas as suas moedas convertidas para BRL.')} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2 font-sans">
            {showBalance ? formatCurrency(balance) : '••••••'}
          </h2>
        </div>

        {/* Multi-currency Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* BRL Card */}
          <div className="bg-[#0A1715] border border-white/5 rounded-2xl p-5 flex flex-col justify-between min-h-[130px] hover:border-[#00F2C9]/20 transition-all group">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl shadow-sm">🇧🇷</span>
                <div>
                  <p className="font-bold text-xs text-white leading-none">BRL</p>
                  <p className="text-[9px] text-gray-500 mt-0.5">Real Brasileiro</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-[#00F2C9] bg-[#00F2C9]/10 px-2 py-0.5 rounded-full">
                + 2,4% a.a.
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Saldo disponível</p>
              <p className="text-xl font-bold text-white mt-1">
                {showBalance ? formatCurrency(balance - blockedBalance) : '••••••'}
              </p>
            </div>
          </div>

          {/* USD Card */}
          <div className="bg-[#0A1715] border border-white/5 rounded-2xl p-5 flex flex-col justify-between min-h-[130px] hover:border-[#00B0FF]/20 transition-all group">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl shadow-sm">🇺🇸</span>
                <div>
                  <p className="font-bold text-xs text-white leading-none">USD</p>
                  <p className="text-[9px] text-gray-500 mt-0.5">Dólar Americano</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-[#00B0FF] bg-[#00B0FF]/10 px-2 py-0.5 rounded-full">
                + 6,0% a.a.
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Saldo disponível</p>
              <p className="text-xl font-bold text-white mt-1">
                {showBalance ? '$ 404,43' : '••••••'}
              </p>
            </div>
          </div>
        </div>

        {/* Add Currency Button */}
        <button 
          onClick={() => showSuccess('Funcionalidade de adicionar nova moeda em breve!')}
          className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-2xl text-xs font-bold text-white transition-all flex items-center justify-center gap-2 mb-8"
        >
          <Plus size={14} className="text-[#00F2C9]" />
          Adicionar nova moeda
        </button>

        {/* Circular Quick Actions */}
        <div className="grid grid-cols-4 gap-4 pt-6 border-t border-white/5">
          <button 
            onClick={() => onQuickAction('depositar')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#142B26] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#05120F] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <Plus size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Adicionar</span>
          </button>

          <button 
            onClick={() => onQuickAction('transferir')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#142B26] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#05120F] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <ArrowUp size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Enviar</span>
          </button>

          {/* Payment Link Quick Action */}
          <button 
            onClick={() => onQuickAction('link-pagamento')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#142B26] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#05120F] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <Link2 size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Link Pago</span>
          </button>

          <button 
            onClick={() => onQuickAction('pagamentos')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#142B26] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#05120F] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <MoreHorizontal size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Mais</span>
          </button>
        </div>
      </div>

      {/* Chart & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Chart */}
        <div className="lg:col-span-2 bg-[#0E1E1B] border border-white/5 rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Fluxo de Gastos</h3>
              <p className="text-xs text-gray-500">Análise de despesas da última semana</p>
            </div>
            <span className="text-xs font-bold text-[#00F2C9] bg-[#00F2C9]/10 px-2.5 py-1 rounded-lg">
              Semanal
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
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
                <Area type="monotone" dataKey="Gastos" stroke="#00F2C9" strokeWidth={2} fillOpacity={1} fill="url(#colorGastos)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-[#0E1E1B] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Últimas Atividades</h3>
              <button 
                onClick={() => setCurrentTab('extrato')}
                className="text-xs text-[#00F2C9] hover:underline flex items-center gap-0.5"
              >
                Ver tudo
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-2.5 hover:bg-white/5 rounded-2xl transition-colors">
                  <div className="flex items-center gap-3">
                    <span className={`p-2 rounded-xl text-xs font-bold ${categoryColors[tx.category] || 'bg-gray-500/10 text-gray-400'}`}>
                      {tx.category[0]}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white line-clamp-1">{tx.title}</p>
                      <p className="text-[10px] text-gray-500">{formatDate(tx.date)}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold ${tx.type === 'entrada' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {tx.type === 'entrada' ? '+' : '-'} {formatCurrency(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;