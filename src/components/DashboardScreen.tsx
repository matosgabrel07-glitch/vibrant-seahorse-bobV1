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
  Link2,
  RefreshCw,
  TrendingDown,
  Wallet,
  X,
  User,
  ShieldCheck
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Transaction, formatCurrency, formatDate, UserProfile } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface DashboardScreenProps {
  user: UserProfile;
  balance: number;
  blockedBalance: number;
  transactions: Transaction[];
  setCurrentTab: (tab: string) => void;
  onQuickAction: (action: string) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({
  user,
  balance,
  blockedBalance,
  transactions,
  setCurrentTab,
  onQuickAction
}) => {
  const [showBalance, setShowBalance] = useState(false);
  const [showMoreModal, setShowMoreModal] = useState(false);
  
  // Currency Converter States
  const [convertFrom, setConvertFrom] = useState<'BRL' | 'USD'>('BRL');
  const [convertAmount, setConvertAmount] = useState('');
  const [convertedResult, setConvertedResult] = useState<number | null>(null);

  const recentTransactions = transactions.slice(0, 5);

  // Extract initials dynamically
  const initials = user.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Simulated Live Exchange Rates
  const exchangeRates = [
    { coin: 'USD / BRL', rate: 'R$ 5,12', change: '+0.45%', up: true },
    { coin: 'EUR / BRL', rate: 'R$ 5,48', change: '-0.12%', up: false },
    { coin: 'GBP / BRL', rate: 'R$ 6,52', change: '+0.28%', up: true },
    { coin: 'BTC / BRL', rate: 'R$ 342.150', change: '+3.14%', up: true },
  ];

  // Chart data preparation (last 7 days of transactions)
  const chartData = [
    { name: 'Seg', Gastos: 0 },
    { name: 'Ter', Gastos: 0 },
    { name: 'Qua', Gastos: 0 },
    { name: 'Qui', Gastos: 0 },
    { name: 'Sex', Gastos: 0 },
    { name: 'Sáb', Gastos: 0 },
    { name: 'Dom', Gastos: 0 },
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

  const handleConvert = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(convertAmount);
    if (isNaN(amt) || amt <= 0) {
      showError('Por favor, insira um valor válido para conversão.');
      return;
    }

    const rate = 5.12; // Simulated rate
    if (convertFrom === 'BRL') {
      setConvertedResult(amt / rate);
    } else {
      setConvertedResult(amt * rate);
    }
    showSuccess('Conversão de moedas simulada com sucesso.');
  };

  const handleMoreAction = (tab: string) => {
    setShowMoreModal(false);
    setCurrentTab(tab);
  };

  return (
    <div className="space-y-6 text-left">
      {/* AstroPay Global Hero Section */}
      <div className="bg-gradient-to-b from-[#061c18] to-[#030e0c] border border-white/5 rounded-[32px] p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        {/* Background decorative glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#00F2C9]/5 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Top Row: Profile Initials, Promo Pill & Eye Toggle */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0c241f] border border-white/10 flex items-center justify-center text-sm font-bold text-[#00F2C9] shadow-inner">
              {initials}
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Conta Global</span>
              <h3 className="text-xs font-bold text-white">{user.name}</h3>
            </div>
          </div>
          
          <div className="flex items-center gap-2.5">
            {/* Non-functional decorative badge */}
            <div 
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#00F2C9]/10 to-[#00B0FF]/10 border border-[#00F2C9]/20 rounded-xl text-xs font-bold text-[#00F2C9] shadow-lg select-none"
            >
              <Gift size={14} />
              Ganhe 5 USD
            </div>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {/* BRL Card */}
          <div className="bg-[#030e0c] border border-white/5 rounded-2xl p-5 flex flex-col justify-between min-h-[130px] hover:border-[#00F2C9]/20 transition-all group">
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
                {showBalance ? formatCurrency(balance) : '••••••'}
              </p>
            </div>
          </div>

          {/* USD Card */}
          <div className="bg-[#030e0c] border border-white/5 rounded-2xl p-5 flex flex-col justify-between min-h-[130px] hover:border-[#00B0FF]/20 transition-all group">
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
                {showBalance ? '$ 0,00' : '••••••'}
              </p>
            </div>
          </div>
        </div>

        {/* Circular Quick Actions */}
        <div className="grid grid-cols-4 gap-4 pt-6 border-t border-white/5">
          <button 
            onClick={() => onQuickAction('depositar')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0c241f] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#020a08] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <Plus size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Adicionar</span>
          </button>

          <button 
            onClick={() => onQuickAction('transferir')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0c241f] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#020a08] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <ArrowUp size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Enviar</span>
          </button>

          {/* Payment Link Quick Action */}
          <button 
            onClick={() => onQuickAction('link-pagamento')}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0c241f] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#020a08] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <Link2 size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Link Pago</span>
          </button>

          <button 
            onClick={() => setShowMoreModal(true)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0c241f] hover:bg-[#00F2C9] text-[#00F2C9] hover:text-[#020a08] border border-white/5 hover:border-transparent flex items-center justify-center transition-all shadow-md">
              <MoreHorizontal size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Mais</span>
          </button>
        </div>
      </div>

      {/* Live Exchange Rates Ticker */}
      <div className="bg-[#06120f] border border-white/5 rounded-[32px] p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Câmbio Comercial</h3>
            <p className="text-xs text-gray-500">Cotações de moedas globais em tempo real</p>
          </div>
          <span className="flex items-center gap-1 text-[10px] font-bold text-[#00F2C9] bg-[#00F2C9]/10 px-2.5 py-1 rounded-lg">
            <RefreshCw size={10} className="animate-spin" />
            Atualizado
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {exchangeRates.map((rate, idx) => (
            <div key={idx} className="bg-[#020a08] border border-white/5 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-gray-400">{rate.coin}</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-sm font-black text-white">{rate.rate}</span>
                <span className={`text-[9px] font-bold flex items-center gap-0.5 ${rate.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {rate.up ? <ArrowUpRight size={10} /> : <TrendingDown size={10} />}
                  {rate.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Currency Converter & Spending Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Chart */}
        <div className="lg:col-span-2 bg-[#06120f] border border-white/5 rounded-[32px] p-6">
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
                  contentStyle={{ backgroundColor: '#06120f', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: '#9CA3AF', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="Gastos" stroke="#00F2C9" strokeWidth={2} fillOpacity={1} fill="url(#colorGastos)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Interactive Currency Converter Widget */}
        <div className="bg-[#06120f] border border-white/5 rounded-[32px] p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Conversor de Moedas</h3>
            <p className="text-xs text-gray-500 mb-4">Simule conversões instantâneas</p>

            <form onSubmit={handleConvert} className="space-y-4">
              <div className="flex items-center justify-between bg-[#020a08] border border-white/5 rounded-2xl p-1">
                <button
                  type="button"
                  onClick={() => { setConvertFrom('BRL'); setConvertedResult(null); }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${convertFrom === 'BRL' ? 'bg-[#00F2C9] text-[#020a08]' : 'text-gray-400'}`}
                >
                  BRL para USD
                </button>
                <button
                  type="button"
                  onClick={() => { setConvertFrom('USD'); setConvertedResult(null); }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${convertFrom === 'USD' ? 'bg-[#00F2C9] text-[#020a08]' : 'text-gray-400'}`}
                >
                  USD para BRL
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Valor a converter</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-xs font-bold text-gray-400">
                    {convertFrom === 'BRL' ? 'R$' : '$'}
                  </span>
                  <input
                    type="number"
                    value={convertAmount}
                    onChange={(e) => { setConvertAmount(e.target.value); setConvertedResult(null); }}
                    placeholder="0,00"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#020a08] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00F2C9] transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-primary text-[#020a08] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5"
              >
                <RefreshCw size={12} />
                Simular Conversão
              </button>
            </form>
          </div>

          {convertedResult !== null && (
            <div className="mt-4 p-3 bg-[#020a08] border border-[#00F2C9]/20 rounded-2xl text-center animate-fade-in">
              <p className="text-[10px] text-gray-500 uppercase font-bold">Resultado Estimado</p>
              <p className="text-base font-black text-[#00F2C9] mt-1">
                {convertFrom === 'BRL' 
                  ? `$ ${convertedResult.toFixed(2)}` 
                  : `R$ ${convertedResult.toFixed(2)}`}
              </p>
              <p className="text-[9px] text-gray-600 mt-0.5">Taxa comercial: 1 USD = 5.12 BRL</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Activities with Premium Empty State */}
      <div className="bg-[#06120f] border border-white/5 rounded-[32px] p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Últimas Atividades</h3>
          {recentTransactions.length > 0 && (
            <button 
              onClick={() => setCurrentTab('extrato')}
              className="text-xs text-[#00F2C9] hover:underline flex items-center gap-0.5"
            >
              Ver tudo
              <ChevronRight size={14} />
            </button>
          )}
        </div>

        {recentTransactions.length > 0 ? (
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
        ) : (
          <div className="py-8 text-center flex flex-col items-center justify-center space-y-3">
            <div className="p-4 bg-[#0c241f] text-[#00F2C9] rounded-full">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Nenhuma atividade recente</p>
              <p className="text-[10px] text-gray-500 mt-1 max-w-xs mx-auto">
                Adicione saldo ou faça uma transferência para começar a movimentar sua conta global AstroPay.
              </p>
            </div>
            <button
              onClick={() => onQuickAction('depositar')}
              className="px-4 py-2 bg-[#00F2C9] text-[#020a08] font-bold rounded-xl text-xs hover:scale-105 transition-all"
            >
              Adicionar Saldo
            </button>
          </div>
        )}
      </div>

      {/* Premium 'Mais' Quick Actions Modal */}
      {showMoreModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 transition-all duration-300">
          <div className="bg-[#06120f]/95 border border-white/10 rounded-[32px] max-w-md w-full p-8 relative overflow-hidden shadow-2xl backdrop-filter backdrop-blur-xl animate-fade-in">
            {/* Close Button */}
            <button 
              onClick={() => setShowMoreModal(false)}
              className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all duration-200"
            >
              <X size={16} />
            </button>

            {/* Modal Header */}
            <div className="text-center pb-6 border-b border-white/5">
              <div className="inline-flex p-4 bg-[#00F2C9]/10 text-[#00F2C9] rounded-3xl mb-4 shadow-lg shadow-[#00F2C9]/5">
                <Sparkles size={28} />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">Ações Rápidas</h3>
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">Acesse todos os serviços premium da sua conta global.</p>
            </div>

            {/* Actions Grid */}
            <div className="grid grid-cols-2 gap-4 py-6">
              {/* Pay Bills */}
              <button
                onClick={() => handleMoreAction('pagamentos')}
                className="p-5 bg-[#020a08] hover:bg-[#0c241f] border border-white/5 hover:border-[#00F2C9]/30 rounded-2xl text-left transition-all duration-300 group space-y-4 shadow-md hover:shadow-lg hover:shadow-[#00F2C9]/5"
              >
                <div className="w-11 h-11 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <DollarSign size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Pagar Contas</h4>
                  <p className="text-[10px] text-gray-500 mt-1">Boletos e consumo</p>
                </div>
              </button>

              {/* Investments */}
              <button
                onClick={() => handleMoreAction('investimentos')}
                className="p-5 bg-[#020a08] hover:bg-[#0c241f] border border-white/5 hover:border-[#00F2C9]/30 rounded-2xl text-left transition-all duration-300 group space-y-4 shadow-md hover:shadow-lg hover:shadow-[#00F2C9]/5"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Investimentos</h4>
                  <p className="text-[10px] text-gray-500 mt-1">Rendimento diário</p>
                </div>
              </button>

              {/* Cards */}
              <button
                onClick={() => handleMoreAction('cartoes')}
                className="p-5 bg-[#020a08] hover:bg-[#0c241f] border border-white/5 hover:border-[#00F2C9]/30 rounded-2xl text-left transition-all duration-300 group space-y-4 shadow-md hover:shadow-lg hover:shadow-[#00F2C9]/5"
              >
                <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <CreditCard size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Meus Cartões</h4>
                  <p className="text-[10px] text-gray-500 mt-1">Físico e virtual</p>
                </div>
              </button>

              {/* Profile */}
              <button
                onClick={() => handleMoreAction('perfil')}
                className="p-5 bg-[#020a08] hover:bg-[#0c241f] border border-white/5 hover:border-[#00F2C9]/30 rounded-2xl text-left transition-all duration-300 group space-y-4 shadow-md hover:shadow-lg hover:shadow-[#00F2C9]/5"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <User size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Minha Conta</h4>
                  <p className="text-[10px] text-gray-500 mt-1">Dados e segurança</p>
                </div>
              </button>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-[10px] text-gray-500">
              <ShieldCheck size={14} className="text-[#00F2C9] drop-shadow-[0_0_4px_rgba(0,242,201,0.3)]" />
              <span className="font-medium tracking-wide">Sessão criptografada e segura</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardScreen;