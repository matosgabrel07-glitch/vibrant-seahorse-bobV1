"use client";

import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  CreditCard, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowLeft, 
  User, 
  FileText, 
  Calendar, 
  Lock,
  ArrowDownLeft,
  ShieldCheck,
  Flame,
  RefreshCw,
  Wifi
} from 'lucide-react';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface ReceiveScreenProps {
  onReceiveSuccess: (amount: number, title: string, category: 'Salário' | 'Outros') => void;
  onBack?: () => void;
}

const ReceiveScreen: React.FC<ReceiveScreenProps> = ({ onReceiveSuccess, onBack }) => {
  const [method, setMethod] = useState<'select' | 'pix' | 'card' | 'processing'>('select');
  
  // Common fields
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  // Card fields
  const [cardName, setCardName] = useState('');
  const [cardCpf, setCardCpf] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isCvvFocused, setIsCvvFocused] = useState(false);

  // Pix states
  const [pixGenerated, setPixGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Processing states
  const [processingStep, setProcessingStep] = useState(0);
  const processingSteps = [
    "Iniciando conexão segura SSL de 256 bits...",
    "Criptografando dados do cartão (PCI-DSS)...",
    "Autenticando com o banco emissor...",
    "Processando transação financeira..."
  ];

  useEffect(() => {
    if (method === 'processing') {
      const interval = setInterval(() => {
        setProcessingStep((prev) => {
          if (prev < processingSteps.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            // Complete transaction
            const numericAmount = getNumericAmount();
            onReceiveSuccess(numericAmount, `Recebido via Bradesco Black - ${cardName}`, 'Salário');
            showSuccess(`Transação aprovada! ${formatCurrency(numericAmount)} adicionado ao seu saldo. 💳`);
            handleReset();
            return 0;
          }
        });
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [method]);

  // Currency Formatter for Input
  const handleAmountChange = (val: string) => {
    const clean = val.replace(/\D/g, '');
    if (!clean) {
      setAmount('');
      return;
    }
    const cents = parseInt(clean, 10);
    const formatted = (cents / 100).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    setAmount(formatted);
  };

  const getNumericAmount = (): number => {
    if (!amount) return 0;
    return parseFloat(amount.replace(/\./g, '').replace(',', '.')) || 0;
  };

  // Formatters
  const handleCpfChange = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 11);
    let formatted = clean;
    if (clean.length > 9) {
      formatted = `${clean.slice(0, 3)}.${clean.slice(3, 6)}.${clean.slice(6, 9)}-${clean.slice(9, 11)}`;
    } else if (clean.length > 6) {
      formatted = `${clean.slice(0, 3)}.${clean.slice(3, 6)}.${clean.slice(6)}`;
    } else if (clean.length > 3) {
      formatted = `${clean.slice(0, 3)}.${clean.slice(3)}`;
    }
    setCardCpf(formatted);
  };

  const handleCardNumberChange = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 16);
    const parts = [];
    for (let i = 0; i < clean.length; i += 4) {
      parts.push(clean.slice(i, i + 4));
    }
    setCardNumber(parts.join(' '));
  };

  const handleExpiryChange = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    if (clean.length > 2) {
      setCardExpiry(`${clean.slice(0, 2)}/${clean.slice(2)}`);
    } else {
      setCardExpiry(clean);
    }
  };

  const handleCvvChange = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 3);
    setCardCvv(clean);
  };

  // Detect Card Brand
  const getCardBrand = () => {
    const cleanNum = cardNumber.replace(/\s/g, '');
    if (cleanNum.startsWith('5361')) return 'Bradesco Black';
    if (cleanNum.startsWith('4')) return 'Visa';
    if (cleanNum.startsWith('5')) return 'Mastercard';
    if (cleanNum.startsWith('3')) return 'Amex';
    return 'AstroPay';
  };

  // Handlers
  const handleGeneratePix = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = getNumericAmount();
    if (numericAmount <= 0) {
      showError('Por favor, insira um valor válido maior que zero.');
      return;
    }
    setPixGenerated(true);
    showSuccess('Cobrança Pix gerada com sucesso! ⚡');
  };

  const handleSimulatePixPayment = () => {
    const numericAmount = getNumericAmount();
    onReceiveSuccess(numericAmount, description || 'Pix Recebido', 'Outros');
    showSuccess(`Pagamento Pix de ${formatCurrency(numericAmount)} recebido com sucesso! 💸`);
    handleReset();
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = getNumericAmount();
    if (numericAmount <= 0) {
      showError('Por favor, insira um valor válido maior que zero.');
      return;
    }
    if (!cardName || !cardCpf || !cardNumber || !cardExpiry || !cardCvv) {
      showError('Por favor, preencha todos os dados do cartão.');
      return;
    }

    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    
    // Enforce strict validation for the specific Bradesco Black card
    const targetCardNumber = '5361472560598143';
    const targetCvv = '780';
    const targetExpiry = '07/29';

    if (cleanCardNumber !== targetCardNumber || cardCvv !== targetCvv || cardExpiry !== targetExpiry) {
      showError('Transação Recusada: Cartão não autorizado ou dados incorretos.');
      return;
    }

    if (cardCpf.length < 14) {
      showError('CPF inválido.');
      return;
    }

    // Switch to high-tech processing screen
    setMethod('processing');
    setProcessingStep(0);
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText('00020101021226580014br.gov.bcb.pix2536astropay-receber-key-simulated');
    setCopied(true);
    showSuccess('Código Pix Copia e Cola copiado! 📋');
    setTimeout(() => setCopied(false), 3000);
  };

  const handleReset = () => {
    setMethod('select');
    setAmount('');
    setDescription('');
    setCardName('');
    setCardCpf('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setPixGenerated(false);
    setIsCvvFocused(false);
  };

  const isBradescoBlack = cardNumber.replace(/\s/g, '').startsWith('5361');

  return (
    <div className="space-y-6 text-left max-w-xl mx-auto">
      {/* Header */}
      {method !== 'processing' && (
        <div className="flex items-center gap-3">
          {method !== 'select' ? (
            <button 
              onClick={() => { if (pixGenerated) setPixGenerated(false); else setMethod('select'); }}
              className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-gray-400 hover:text-white transition-all"
            >
              <ArrowLeft size={16} />
            </button>
          ) : (
            onBack && (
              <button 
                onClick={onBack}
                className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-gray-400 hover:text-white transition-all"
              >
                <ArrowLeft size={16} />
              </button>
            )
          )}
          <div>
            <h2 className="text-2xl font-black text-white">Receber Pagamento</h2>
            <p className="text-xs text-gray-400">Escolha como deseja receber seus fundos com segurança.</p>
          </div>
        </div>
      )}

      {/* Method Selection */}
      {method === 'select' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Pix Option */}
          <button
            onClick={() => setMethod('pix')}
            className="p-6 bg-[#0E1E1B] hover:bg-[#142B26] border border-white/5 hover:border-[#00F2C9]/30 rounded-3xl text-left transition-all group space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#00F2C9]/10 text-[#00F2C9] flex items-center justify-center group-hover:scale-110 transition-transform">
              <QrCode size={24} />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Cobrar via Pix</h3>
              <p className="text-xs text-gray-400 mt-1">Gere um QR Code instantâneo para receber transferências na hora.</p>
            </div>
          </button>

          {/* Card Option */}
          <button
            onClick={() => setMethod('card')}
            className="p-6 bg-[#0E1E1B] hover:bg-[#142B26] border border-white/5 hover:border-[#00B0FF]/30 rounded-3xl text-left transition-all group space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#00B0FF]/10 text-[#00B0FF] flex items-center justify-center group-hover:scale-110 transition-transform">
              <CreditCard size={24} />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Cobrar via Cartão</h3>
              <p className="text-xs text-gray-400 mt-1">Receba pagamentos digitando os dados do cartão de crédito do pagador.</p>
            </div>
          </button>
        </div>
      )}

      {/* Pix Flow */}
      {method === 'pix' && !pixGenerated && (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6">
          <form onSubmit={handleGeneratePix} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Valor a Receber</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-400 font-bold text-sm">R$</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder="0,00"
                  className="w-full pl-10 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Descrição (Opcional)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex: Aluguel, Almoço, etc."
                className="w-full px-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              Gerar QR Code Pix
              <QrCode size={16} />
            </button>
          </form>
        </div>
      )}

      {method === 'pix' && pixGenerated && (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-8 text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-black text-white">QR Code Pix Gerado</h3>
            <p className="text-xs text-gray-400">Mostre o código abaixo ou envie o Copia e Cola para o pagador.</p>
          </div>

          {/* Simulated QR Code Box */}
          <div className="bg-white p-4 rounded-2xl w-48 h-48 mx-auto flex items-center justify-center shadow-lg relative group">
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
              <span className="text-[10px] text-black font-bold bg-white/90 px-2 py-1 rounded-md shadow">AstroPay Pix</span>
            </div>
            {/* High-tech simulated QR Code vector */}
            <svg className="w-full h-full text-[#05120F]" viewBox="0 0 100 100" fill="currentColor">
              <path d="M5 5h30v30H5V5zm6 6v18h18V11H11zm54-6h30v30H65V5zm6 6v18h18V11H71zM5 65h30v30H5V65zm6 6v18h18V71H11zm44-20h10v10H55V51zm10 10h10v10H65V61zm-10 10h10v10H55V71zm20 0h10v10H75V71zm10-10h10v10H85V61zm-10-10h10v10H75V51zm10 20h10v10H85V71zM45 45h10v10H45V45zm10-10h10v10H55V35zM35 45h10v10H35V45zm10 10h10v10H45V55z" />
            </svg>
          </div>

          <div className="bg-[#1A1A24] border border-white/5 rounded-2xl p-4 flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-gray-300 truncate select-all">astropay-receber-key-simulated...</span>
            <button
              onClick={handleCopyPix}
              className="p-2 bg-[#00F2C9] text-[#05120F] rounded-xl hover:scale-105 transition-all shrink-0"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>

          <div className="bg-[#1A1A24]/50 p-4 rounded-2xl border border-white/5 text-left space-y-2 max-w-xs mx-auto">
            <p className="text-xs text-gray-400">Valor: <strong className="text-white">{formatCurrency(getNumericAmount())}</strong></p>
            {description && <p className="text-xs text-gray-400">Descrição: <strong className="text-white">{description}</strong></p>}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSimulatePixPayment}
              className="flex-1 py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles size={14} />
              Simular Recebimento
            </button>
            <button
              onClick={handleReset}
              className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {method === 'card' && (
        <div className="space-y-6">
          {/* Interactive Virtual Card Preview */}
          <div className="flex flex-col items-center justify-center bg-[#13131A] border border-white/5 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00B0FF]/5 rounded-full blur-[40px] pointer-events-none"></div>
            
            <div className={`flip-card w-full max-w-[340px] h-[200px] ${isCvvFocused ? 'flipped' : ''}`}>
              <div className="flip-card-inner w-full h-full relative duration-500">
                {/* Front Side */}
                <div className={`flip-card-front absolute inset-0 border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-2xl transition-all duration-300 ${
                  isBradescoBlack 
                    ? 'bg-gradient-to-br from-[#111111] via-[#222222] to-[#000000] border-amber-500/30' 
                    : 'bg-gradient-to-br from-[#1E293B] to-[#0F172A]'
                }`}>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <Flame className={isBradescoBlack ? 'text-amber-500' : 'text-[#00F2C9]'} size={20} />
                      <span className="font-black text-xs tracking-tight text-white">
                        {isBradescoBlack ? 'Bradesco' : 'AstroPay'}
                      </span>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                      isBradescoBlack 
                        ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20' 
                        : 'text--[#00B0FF] bg-[#00B0FF]/10'
                    }`}>
                      {getCardBrand()}
                    </span>
                  </div>

                  {/* Chip and Contactless Icons */}
                  <div className="flex items-center justify-between -mt-2">
                    {/* Simulated Gold Chip */}
                    <div className="w-9 h-7 bg-gradient-to-br from-amber-300 to-amber-500 rounded-md border border-amber-600/30 relative overflow-hidden">
                      <div className="absolute inset-0 grid grid-cols-3 gap-0.5 p-0.5 opacity-40">
                        <div className="border-r border-b border-black/20"></div>
                        <div className="border-r border-b border-black/20"></div>
                        <div className="border-b border-black/20"></div>
                        <div className="border-r border-black/20"></div>
                        <div className="border-r border-black/20"></div>
                        <div></div>
                      </div>
                    </div>
                    <Wifi className="text-white/40 rotate-90" size={18} />
                  </div>

                  <div className="space-y-3">
                    <p className="text-base font-mono tracking-widest text-white">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[8px] text-gray-500 uppercase font-bold">Titular</p>
                        <p className="text-xs font-bold text-white truncate max-w-[160px]">
                          {cardName || 'NOME DO TITULAR'}
                        </p>
                      </div>
                      <div>
                        <p className="text-[8px] text-gray-500 uppercase font-bold">Validade</p>
                        <p className="text-xs font-bold text-white">{cardExpiry || 'MM/AA'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div className={`flip-card-back absolute inset-0 border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-2xl transition-all duration-300 ${
                  isBradescoBlack 
                    ? 'bg-gradient-to-br from-[#000000] via-[#111111] to-[#222222] border-amber-500/30' 
                    : 'bg-gradient-to-br from-[#0F172A] to-[#1E293B]'
                }`}>
                  <div className="w-full h-8 bg-black -mx-5 mt-1"></div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="bg-white/10 h-7 w-24 rounded px-2 flex items-center justify-end">
                      <span className="text-[10px] text-white font-mono tracking-wider">{cardCvv || '•••'}</span>
                    </div>
                    <span className="text-[8px] text-gray-500">
                      {isBradescoBlack ? 'Bradesco Black Secure' : 'AstroPay Secure Card'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6">
            <form onSubmit={handleCardSubmit} className="space-y-5">
              {/* Amount */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Valor a Cobrar</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400 font-bold text-sm">R$</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    placeholder="0,00"
                    className="w-full pl-10 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00B0FF] transition-all"
                    required
                  />
                </div>
              </div>

              {/* Cardholder Name */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Nome do Titular (Como no cartão)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-500">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    placeholder="Nome impresso no cartão"
                    className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00B0FF] transition-all"
                    required
                  />
                </div>
              </div>

              {/* Cardholder CPF */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">CPF do Titular</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-500">
                    <FileText size={16} />
                  </span>
                  <input
                    type="text"
                    value={cardCpf}
                    onChange={(e) => handleCpfChange(e.target.value)}
                    placeholder="000.000.000-00"
                    className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00B0FF] transition-all"
                    required
                  />
                </div>
              </div>

              {/* Card Number */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Número do Cartão</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-500">
                    <CreditCard size={16} />
                  </span>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => handleCardNumberChange(e.target.value)}
                    placeholder="0000 0000 0000 0000"
                    className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00B0FF] transition-all"
                    required
                  />
                </div>
              </div>

              {/* Expiry & CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Validade</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-gray-500">
                      <Calendar size={16} />
                    </span>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => handleExpiryChange(e.target.value)}
                      placeholder="MM/AA"
                      className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00B0FF] transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">CVV</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-gray-500">
                      <Lock size={16} />
                    </span>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => handleCvvChange(e.target.value)}
                      onFocus={() => setIsCvvFocused(true)}
                      onBlur={() => setIsCvvFocused(false)}
                      placeholder="•••"
                      maxLength={3}
                      className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00B0FF] transition-all"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                Confirmar e Cobrar Cartão
                <Sparkles size={16} />
              </button>

              {/* Security Trust Badges */}
              <div className="flex items-center justify-center gap-2 pt-4 border-t border-white/5 text-[10px] text-gray-500">
                <ShieldCheck size={14} className="text-[#00F2C9]" />
                <span>PCI-DSS Compliant & Criptografia SSL de 256 bits</span>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* High-tech Simulated Processing Screen */}
      {method === 'processing' && (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-8 text-center space-y-6 py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#00B0FF]/5 to-transparent pointer-events-none"></div>
          
          <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
            {/* Outer spinning ring */}
            <div className="absolute inset-0 border-4 border-[#00B0FF]/20 border-t-[#00B0FF] rounded-full animate-spin"></div>
            {/* Inner pulsing shield */}
            <div className="p-4 bg-[#00B0FF]/10 text-[#00B0FF] rounded-full animate-pulse">
              <ShieldCheck size={32} />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-black text-white">Processando Pagamento</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto">
              Por favor, não feche esta página ou atualize o navegador.
            </p>
          </div>

          {/* Dynamic Step Indicator */}
          <div className="bg-[#1A1A24] border border-white/5 rounded-2xl p-4 max-w-sm mx-auto text-left space-y-3">
            {processingSteps.map((stepText, idx) => {
              const isCompleted = processingStep > idx;
              const isCurrent = processingStep === idx;
              return (
                <div key={idx} className="flex items-center gap-3 text-xs transition-all duration-300">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isCompleted ? 'bg-emerald-500/20 text-emerald-400' :
                    isCurrent ? 'bg-[#00B0FF]/20 text-[#00B0FF] animate-pulse' : 'bg-white/5 text-gray-600'
                  }`}>
                    {isCompleted ? '✓' : isCurrent ? <RefreshCw size={10} className="animate-spin" /> : idx + 1}
                  </div>
                  <span className={`font-medium ${
                    isCompleted ? 'text-gray-400 line-through' :
                    isCurrent ? 'text-white font-bold' : 'text-gray-600'
                  }`}>
                    {stepText}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-[10px] text-gray-500">
            <Lock size={12} className="text-[#00B0FF]" />
            <span>Sua transação está protegida por criptografia de ponta a ponta.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceiveScreen;