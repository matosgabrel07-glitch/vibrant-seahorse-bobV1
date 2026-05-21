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
  ShieldCheck,
  HelpCircle,
  Award,
  CheckCircle2,
  ArrowRight,
  AlertTriangle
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
  { 
    id: 'tesouro', 
    title: 'Tesouro Selic 2029', 
    yield: 'Selic + 0,15%', 
    minInvest: 150, 
    risk: 'Muito Baixo', 
    rate: 0.109,
    liquidity: 'D+1 (Próximo dia útil)',
    fgc: 'Garantia Soberana (Tesouro Nacional)',
    recommendedFor: 'Conservador'
  },
  { 
    id: 'cdb', 
    title: 'CDB Liquidez Diária', 
    yield: '110% do CDI', 
    minInvest: 100, 
    risk: 'Baixo', 
    rate: 0.118,
    liquidity: 'Imediata (Resgate 24/7)',
    fgc: 'Garantido pelo FGC até R$ 250 mil',
    recommendedFor: 'Moderado'
  },
  { 
    id: 'fundos', 
    title: 'Fundo NovaPay Ações', 
    yield: 'Histórico +24% a.a.', 
    minInvest: 500, 
    risk: 'Alto', 
    rate: 0.24,
    liquidity: 'D+5 (5 dias úteis)',
    fgc: 'Sem garantia FGC (Renda Variável)',
    recommendedFor: 'Arrojado'
  },
];

const QUIZ_QUESTIONS = [
  {
    question: "Qual o seu principal objetivo ao investir seu dinheiro?",
    options: [
      { text: "Preservar meu patrimônio e ter acesso rápido ao dinheiro se precisar.", points: "Conservador" },
      { text: "Equilibrar segurança e rentabilidade, aceitando pequenas oscilações.", points: "Moderado" },
      { text: "Maximizar meus ganhos a longo prazo, mesmo correndo riscos de perdas temporárias.", points: "Arrojado" }
    ]
  },
  {
    question: "O que você faria se visse seu investimento cair 15% em um mês?",
    options: [
      { text: "Resgataria todo o dinheiro imediatamente para evitar mais perdas.", points: "Conservador" },
      { text: "Manteria o investimento e esperaria a recuperação do mercado.", points: "Moderado" },
      { text: "Aproveitaria a oportunidade para investir ainda mais dinheiro com desconto.", points: "Arrojado" }
    ]
  },
  {
    question: "Por quanto tempo você planeja manter seus recursos investidos?",
    options: [
      { text: "Menos de 1 ano.", points: "Conservador" },
      { text: "De 1 a 3 anos.", points: "Moderado" },
      { text: "Mais de 3 anos.", points: "Arrojado" }
    ]
  }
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

  // Suitability Quiz States
  const [investorProfile, setInvestorProfile] = useState<'Conservador' | 'Moderado' | 'Arrojado'>('Moderado');
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);

  // Yield Simulator States
  const [simProduct, setSimProduct] = useState<typeof INVESTMENT_PRODUCTS[0]>(INVESTMENT_PRODUCTS[1]); // Default to CDB
  const [simAmount, setSimAmount] = useState(1000);
  const [simMonths, setSimMonths] = useState(12);

  // Calculate simulated yield based on selected product rate
  const monthlyRate = Math.pow(1 + simProduct.rate, 1 / 12) - 1;
  const simResultAstroPay = simAmount * Math.pow(1 + monthlyRate, simMonths);
  const simResultPoupanca = simAmount * Math.pow(1 + 0.005, simMonths); // Poupança ~6% a.y.

  // Dynamic chart data based on actual invested balance or simulator
  const getChartData = () => {
    if (investedBalance > 0) {
      // Show actual growth simulation based on current balance
      const actualMonthlyYield = investedBalance * monthlyRate;
      return [
        { name: 'Atual', Patrimônio: investedBalance },
        { name: '1 Mês', Patrimônio: investedBalance + actualMonthlyYield },
        { name: '2 Meses', Patrimônio: investedBalance + (actualMonthlyYield * 2) },
        { name: '3 Meses', Patrimônio: investedBalance + (actualMonthlyYield * 3) },
        { name: '6 Meses', Patrimônio: investedBalance + (actualMonthlyYield * 6) },
        { name: '1 Ano', Patrimônio: investedBalance * (1 + simProduct.rate) },
      ];
    } else {
      // Show simulator growth
      return [
        { name: 'Início', Patrimônio: simAmount },
        { name: '3 Meses', Patrimônio: simAmount * Math.pow(1 + monthlyRate, 3) },
        { name: '6 Meses', Patrimônio: simAmount * Math.pow(1 + monthlyRate, 6) },
        { name: '9 Meses', Patrimônio: simAmount * Math.pow(1 + monthlyRate, 9) },
        { name: '1 Ano', Patrimônio: simAmount * Math.pow(1 + monthlyRate, 12) },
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

  // Suitability Quiz Logic
  const handleStartQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setShowQuizModal(true);
  };

  const handleAnswerSelect = (points: string) => {
    const updatedAnswers = [...quizAnswers, points];
    setQuizAnswers(updatedAnswers);

    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      // Calculate final profile based on majority of answers
      const counts = updatedAnswers.reduce((acc, val) => {
        acc[val] = (acc[val] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      let finalProfile: 'Conservador' | 'Moderado' | 'Arrojado' = 'Moderado';
      if (counts['Conservador'] && counts['Conservador'] >= 2) finalProfile = 'Conservador';
      else if (counts['Arrojado'] && counts['Arrojado'] >= 2) finalProfile = 'Arrojado';

      setInvestorProfile(finalProfile);
      showSuccess(`Análise concluída: Seu perfil de investidor foi definido como ${finalProfile}.`);
      setShowQuizModal(false);
    }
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

        {/* Investor Profile Card with Suitability Quiz */}
        <div className="bg-[#0E1E1B] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Perfil de Investidor</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full">
                {investorProfile}
              </span>
            </div>
            <p className="text-sm font-bold text-white mt-2">
              {investorProfile === 'Conservador' ? 'Foco em Segurança' : 
               investorProfile === 'Moderado' ? 'Equilíbrio & Crescimento' : 'Alta Performance'}
            </p>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              {investorProfile === 'Conservador' ? 'Seu portfólio prioriza a preservação de capital com liquidez diária.' : 
               investorProfile === 'Moderado' ? 'Seu portfólio busca um equilíbrio saudável entre segurança e rentabilidade.' : 
               'Você busca maximizar ganhos de longo prazo aceitando oscilações de mercado.'}
            </p>
          </div>
          
          <div className="pt-4 border-t border-white/5 mt-4 flex flex-col gap-2">
            <button
              onClick={handleStartQuiz}
              className="w-full py-2 bg-[#00F2C9]/10 hover:bg-[#00F2C9]/20 border border-[#00F2C9]/20 rounded-xl text-xs font-bold text-[#00F2C9] transition-all flex items-center justify-center gap-1.5"
            >
              <Award size={14} />
              Refazer Teste de Perfil
            </button>
            <div className="flex items-center gap-1.5 text-[9px] text-gray-500 justify-center">
              <ShieldCheck size={12} className="text-[#00F2C9]" />
              <span>Garantido pelo FGC</span>
            </div>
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
              <p className="text-xs text-gray-500">Projeção de rendimento com base na taxa do produto selecionado</p>
            </div>
            <span className="text-xs font-bold text-[#00F2C9] bg-[#00F2C9]/10 px-2.5 py-1 rounded-lg">
              {simProduct.yield}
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
              {/* Product Selector for Simulation */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Produto Simulado</label>
                <select
                  value={simProduct.id}
                  onChange={(e) => {
                    const prod = INVESTMENT_PRODUCTS.find(p => p.id === e.target.value);
                    if (prod) setSimProduct(prod);
                  }}
                  className="w-full px-3 py-2 bg-[#05120F] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00F2C9] transition-all"
                >
                  {INVESTMENT_PRODUCTS.map(p => (
                    <option key={p.id} value={p.id}>{p.title} ({p.yield})</option>
                  ))}
                </select>
              </div>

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
              <span className="text-gray-400">No AstroPay ({simProduct.title}):</span>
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
          {INVESTMENT_PRODUCTS.map((product) => {
            const isRecommended = investorProfile === product.recommendedFor;
            return (
              <div 
                key={product.id} 
                className={`bg-[#0E1E1B] border rounded-3xl p-6 flex flex-col justify-between h-full transition-all relative overflow-hidden ${
                  isRecommended 
                    ? 'border-[#00F2C9] shadow-lg shadow-[#00F2C9]/5' 
                    : 'border-white/5 hover:border-[#00F2C9]/20'
                }`}
              >
                {isRecommended && (
                  <div className="absolute top-0 right-0 bg-[#00F2C9] text-[#05120F] text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                    Recomendado
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-1 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full">
                      Risco {product.risk}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-white">{product.title}</h4>
                    <p className="text-xs text-gray-400 mt-1">Rentabilidade: <strong className="text-[#00F2C9]">{product.yield}</strong></p>
                  </div>

                  {/* Technical Details */}
                  <div className="space-y-2 pt-3 border-t border-white/5 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Liquidez:</span>
                      <span className="text-gray-300 font-medium">{product.liquidity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Garantia:</span>
                      <span className="text-gray-300 font-medium text-right max-w-[150px] truncate" title={product.fgc}>
                        {product.fgc}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] text-gray-500 uppercase font-bold">Mínimo</p>
                    <p className="text-xs font-bold text-white">{formatCurrency(product.minInvest)}</p>
                  </div>
                  <button
                    onClick={() => handleInvestClick(product)}
                    className="px-4 py-2 bg-[#00F2C9] hover:bg-[#00F2C9]/90 text-[#05120F] font-bold rounded-xl text-xs transition-all flex items-center gap-1"
                  >
                    Investir
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Suitability Quiz Modal */}
      {showQuizModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0E1E1B] border border-white/10 rounded-3xl max-w-lg w-full p-6 relative overflow-hidden shadow-2xl">
            <button 
              onClick={() => setShowQuizModal(false)}
              className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            {/* Progress Bar */}
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mb-6">
              <div 
                className="bg-[#00F2C9] h-full transition-all duration-300" 
                style={{ width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>

            <div className="text-center pb-4">
              <span className="text-[10px] font-bold text-[#00F2C9] uppercase tracking-wider">
                Pergunta {quizStep + 1} de {QUIZ_QUESTIONS.length}
              </span>
              <h3 className="text-base font-bold text-white mt-2">
                {QUIZ_QUESTIONS[quizStep].question}
              </h3>
            </div>

            <div className="space-y-3 py-4">
              {QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(opt.points)}
                  className="w-full p-4 bg-[#05120F] hover:bg-[#00F2C9]/5 border border-white/5 hover:border-[#00F2C9]/30 rounded-2xl text-left text-xs text-gray-300 hover:text-white transition-all flex items-center justify-between group"
                >
                  <span>{opt.text}</span>
                  <ArrowRight size={14} className="text-gray-500 group-hover:text-[#00F2C9] transition-colors shrink-0 ml-3" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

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