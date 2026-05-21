"use client";

import React, { useState } from 'react';
import { 
  Link2, 
  Copy, 
  Check, 
  Sparkles, 
  DollarSign, 
  Calendar, 
  FileText, 
  Share2,
  ArrowLeft
} from 'lucide-react';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface PaymentLinkScreenProps {
  onBack?: () => void;
}

const PaymentLinkScreen: React.FC<PaymentLinkScreenProps> = ({ onBack }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [expiration, setExpiration] = useState('24h');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerateLink = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      showError('Por favor, insira um valor válido maior que zero.');
      return;
    }

    // Generate a simulated professional payment link
    const randomId = Math.random().toString(36).substring(2, 10).toUpperCase();
    const link = `https://astropay.link/pay/${randomId}`;
    setGeneratedLink(link);
    showSuccess('Link de pagamento gerado com sucesso! 🚀');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    showSuccess('Link copiado para a área de transferência! 📋');
    setTimeout(() => setCopied(false), 3000);
  };

  const handleReset = () => {
    setAmount('');
    setDescription('');
    setExpiration('24h');
    setGeneratedLink('');
  };

  return (
    <div className="space-y-6 text-left max-w-xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3">
        {onBack && (
          <button 
            onClick={onBack}
            className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-gray-400 hover:text-white transition-all"
          >
            <ArrowLeft size={16} />
          </button>
        )}
        <div>
          <h2 className="text-2xl font-black text-white">Link de Pagamento</h2>
          <p className="text-xs text-gray-400">Crie links de cobrança personalizados e receba pagamentos de qualquer pessoa.</p>
        </div>
      </div>

      {!generatedLink ? (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6">
          <form onSubmit={handleGenerateLink} className="space-y-5">
            {/* Amount Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Valor a Cobrar</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-400 font-bold text-sm">R$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0,00"
                  step="0.01"
                  className="w-full pl-10 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                  required
                />
              </div>
            </div>

            {/* Description Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Descrição da Cobrança</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  <FileText size={16} />
                </span>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: Venda de produto, serviço prestado..."
                  className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                  required
                />
              </div>
            </div>

            {/* Expiration Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Validade do Link</label>
              <div className="grid grid-cols-3 gap-3">
                {['24h', '7 dias', 'Sem limite'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setExpiration(time)}
                    className={`py-2.5 rounded-xl text-xs font-bold text-white border transition-all ${
                      expiration === time 
                        ? 'bg-[#00F2C9]/10 border-[#00F2C9] text-[#00F2C9]' 
                        : 'bg-[#1A1A24] border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              Gerar Link de Pagamento
              <Link2 size={16} />
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-8 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#00F2C9]/5 to-transparent pointer-events-none"></div>

          <div className="inline-flex p-4 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full animate-bounce">
            <Sparkles size={32} />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-black text-white">Link Gerado com Sucesso!</h3>
            <p className="text-xs text-gray-400">Compartilhe o link abaixo para receber o pagamento.</p>
          </div>

          {/* Link Display Box */}
          <div className="bg-[#1A1A24] border border-white/5 rounded-2xl p-4 flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-gray-300 truncate select-all">{generatedLink}</span>
            <button
              onClick={handleCopyLink}
              className="p-2 bg-[#00F2C9] text-[#05120F] rounded-xl hover:scale-105 transition-all shrink-0"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>

          {/* Summary Card */}
          <div className="bg-[#1A1A24]/50 p-4 rounded-2xl border border-white/5 text-left space-y-2 max-w-xs mx-auto">
            <p className="text-xs text-gray-400">Valor: <strong className="text-white">{formatCurrency(parseFloat(amount))}</strong></p>
            <p className="text-xs text-gray-400">Descrição: <strong className="text-white">{description}</strong></p>
            <p className="text-xs text-gray-400">Expira em: <strong className="text-white">{expiration}</strong></p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                navigator.share ? navigator.share({ title: 'Pagar via AstroPay', url: generatedLink }) : handleCopyLink();
              }}
              className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2"
            >
              <Share2 size={14} />
              Compartilhar
            </button>
            <button
              onClick={handleReset}
              className="flex-1 py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all"
            >
              Criar Outro Link
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentLinkScreen;