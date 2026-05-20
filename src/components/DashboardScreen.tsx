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
  ChevronRight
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
      {/* Top Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-[#13131A] to-[#1A1A26] border border-white/5 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[200px]">
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#00E676]/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
          
          <div className="flex justify-between items-start z-10">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Saldo Total</p>
              <div className="flex items-center gap-3 mt-1">
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                  {showBalance ? formatCurrency(balance) : '••••••'}
                </h2>
                <button 
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                  {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1.5 bg-[#00E676]/10 text-[#00E676] rounded-full flex items-center gap-1">
              <Sparkles size={12} />
              Conta Premium
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5 z-10">
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Disponível</p>
              <p className="text-sm font-bold text-emerald-400">
                {showBalance ? formatCurrency(balance - blockedBalance) : '••••••'}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Bloqueado / Reservado</p>
              <p className="text-sm font-bold text-amber-400">
                {showBalance ? formatCurrency(blockedBalance) : '••••••'}
              </p>
            </div>
          </div>
        </div>

        {/* Monthly Summary Card */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Resumo Mensal</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
                  <ArrowDownLeft size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase">Entradas</p>
                  <p className="text-sm font-bold text-emerald-400">{formatCurrency(totalIncome)}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-rose-500/5 border border-rose-500/10 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl">
                  <ArrowUpRight size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase">Saídas</p>
                  <p className="text-sm font-bold text-rose-400">{formatCurrency(totalExpense)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Ações Rápidas</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <button 
            onClick={() => onQuickAction('transferir')}
            className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex flex-col items-center gap-2 transition-all group"
          >
            <div className="p-3 bg-[#00E676]/10 text-[#00E676] rounded-xl group-hover:scale-110 transition-transform">
              <ArrowLeftRight size={20} />
            </div>
            <span className="text-xs font-bold text-gray-300">Enviar Pix</span>
          </button>

          <button 
            onClick={() => onQuickAction('pagamentos')}
            className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex flex-col items-center gap-2 transition-all group"
          >
            <div className="p-3 bg-[#00B0FF]/10 text-[#00B0FF] rounded-xl group-hover:scale-110 transition-transform">
              <DollarSign size={20} />
            </div>
            <span className="text-xs font-bold text-gray-300">Pagar Conta</span>
          </button>

          <button 
            onClick={() => onQuickAction('depositar')}
            className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex flex-col items-center gap-2 transition-all group"
          >
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl group-hover:scale-110 transition-transform">
              <Plus size={20} />
            </div>
            <span className="text-xs font-bold text-gray-300">Depositar</span>
          </button>

          <button 
            onClick={() => onQuickAction('cobrar')}
            className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex flex-col items-center gap-2 transition-all group"
          >
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl group-hover:scale-110 transition-transform">
              <QrCode size={20} />
            </div>
            <span className="text-xs font-bold text-gray-300">Cobrar</span>
          </button>

          <button 
            onClick={() => onQuickAction('investimentos')}
            className="p-4 bg-[#13131A] hover:bg-[#1A1A26] border border-white/5 rounded-2xl flex flex-col items-center gap-2 transition-all group col-span-2 sm:col-span-1"
          >
            <div className="p-3 bg-pink-500/10 text-pink-400 rounded-xl group-hover:scale-110 transition-transform">
              <TrendingUp size={20} />
            </div>
            <span className="text-xs font-bold text-gray-300">Investir</span>
          </button>
        </div>
      </div>

      {/* Chart & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Chart */}
        <div className="lg:col-span-2 bg-[#13131A] border border-white/5 rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Fluxo de Gastos</h3>
              <p className="text-xs text-gray-500">Análise de despesas da última semana</p>
            </div>
            <span className="text-xs font-bold text-[#00E676] bg-[#00E676]/10 px-2.5 py-1 rounded-lg">
              Semanal
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E676" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00E676" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} />
                <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#13131A', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: '#9CA3AF', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="Gastos" stroke="#00E676" strokeWidth={2} fillOpacity={1} fill="url(#colorGastos)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Últimas Atividades</h3>
              <button 
                onClick={() => setCurrentTab('extrato')}
                className="text-xs text-[#00E676] hover:underline flex items-center gap-0.5"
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