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
  ArrowDown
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
  const [showBalance, setShowBalance] = useState(true);

  // Calculate monthly summary
  const recentTransactions = transactions.slice(0, 5);
  const totalIncome = transactions
    .filter(t => t.type === 'entrada' && t.status === 'concluido')
    .reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions
    .filter(t => t.type === 'saida' && t.status === 'concluido')
    .reduce((acc, curr) => acc + curr.amount, 0);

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
      {/* AstroPay Hero Section */}
      <div className="bg-[#081613] border border-white/5 rounded-3xl p-6 relative overflow-hidden">
        {/* Top Row: Initials & Promo Pill & Eye */}
        <div className="flex justify-between items-center mb-6">
          <div className="w-10 h-10 rounded-full bg-[#142B26] border border-white/10 flex items-center justify-center text-sm font-bold text-gray-300">
            JS
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => showSuccess('Você resgatou seu bônus de 5 USD! 💵')}
              className="px-4 py-1.5 bg-[#00F2C9] hover:bg-[#00D1B2] text-[#05120F] font-bold text-xs rounded-full transition-all"
            >
              Ganhe 5 USD
            </button>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-300 transition-colors"
            >
              {showBalance ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Balance Row */}
        <div className="mb-6">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
            <span>Saldo total</span>
            <Info size={14} className="cursor-pointer" onClick={() => showSuccess('Este é o saldo consolidado de todas as suas moedas.')} />
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mt-1">
            {showBalance ? formatCurrency(balance) : '••••••'}
          </h2>
        </div>

        {/* Multi-currency Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* BRL Card */}
          <div className="bg-[#0E221E] border border-white/5 rounded-2xl p-4 flex flex-col justify-between min-h-[120px]">
            <div className="flex items-center gap-2">
              <span className="text-lg">🇧🇷</span>
              <span className="font-bold text-xs text-white">BRL</span>
            </div>
            <div className="mt-3">
              <p className="text-[10px] text-gray-400">Saldo disponível</p>
              <p className="text-lg font-black text-white mt-0.5">
                {showBalance ? formatCurrency(balance - blockedBalance) : '••••••'}
              </p>
            </div>
            <span className="text-[10px] text-[#00F2C9] font-bold mt-2 flex items-center gap-0.5">
              + 2,4% a.a.
            </span>
          </div>

          {/* USD Card */}
          <div className="bg-[#0E221E] border border-white/5 rounded-2xl p-4 flex flex-col justify-between min-h-[120px]">
            <div className="flex items-center gap-2">
              <span className="text-lg">🇺🇸</span>
              <span className="font-bold text-xs text-white">USD</span>
            </div>
            <div className="mt-3">
              <p className="text-[10px] text-gray-400">Saldo disponível</p>
              <p className="text-lg font-black text-white mt-0.5">
                {showBalance ? '$ 404,43' : '••••••'}
              </p>
            </div>
            <span className="text-[10px] text-[#00F2C9] font-bold mt-2 flex items-center gap-0.5">
              + 6,0% a.a.
            </span>
          </div>
        </div>

        {/* Add Currency Button */}
        <button 
          onClick={() => showSuccess('Funcionalidade de adicionar nova moeda em breve!')}
          className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center gap-1.5 mb-6"
        >
          <Plus size={14} />
          Adicionar moeda
        </button>

        {/* Circular Quick Actions */}
        <div className="grid grid-cols-4 gap-2 pt-4 border-t border-white/5">
          <button 
            onClick={() => onQuickAction('depositar')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#00F2C9] hover:bg-[#00D1B2] text-[#05120F] flex items-center justify-center transition-all group-hover:scale-105">
              <Plus size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-300">Adicionar</span>
          </button>

          <button 
            onClick={() => onQuickAction('transferir')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#00F2C9] hover:bg-[#00D1B2] text-[#05120F] flex items-center justify-center transition-all group-hover:scale-105">
              <ArrowUp size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-300">Enviar</span>
          </button>

          <button 
            onClick={() => onQuickAction('cobrar')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#00F2C9] hover:bg-[#00D1B2] text-[#05120F] flex items-center justify-center transition-all group-hover:scale-105">
              <ArrowDown size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-300">Receber</span>
          </button>

          <button 
            onClick={() => onQuickAction('pagamentos')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#00F2C9] hover:bg-[#00D1B2] text-[#05120F] flex items-center justify-center transition-all group-hover:scale-105">
              <MoreHorizontal size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-300">Mais</span>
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