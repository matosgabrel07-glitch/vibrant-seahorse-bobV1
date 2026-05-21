"use client";

import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  QrCode, 
  Sparkles, 
  User, 
  ArrowLeft,
  DollarSign,
  Flame,
  Users
} from 'lucide-react';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface TransferScreenProps {
  balance: number;
  onTransferSuccess: (amount: number, title: string, description: string) => void;
}

const TransferScreen: React.FC<TransferScreenProps> = ({ balance, onTransferSuccess }) => {
  const [step, setStep] = useState<'input' | 'review' | 'success'>('input');
  const [pixKey, setPixKey] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [recipientName, setRecipientName] = useState('');

  const handleNext = () => {
    if (!pixKey) {
      showError('Por favor, insira uma chave Pix ou selecione um contato.');
      return;
    }
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      showError('Por favor, insira um valor válido maior que zero.');
      return;
    }
    if (numericAmount > balance) {
      showError('Saldo insuficiente para realizar esta transferência.');
      return;
    }

    if (!recipientName) {
      setRecipientName(pixKey.includes('@') ? 'Contato Externo' : 'Destinatário Pix');
    }
    setStep('review');
  };

  const handleConfirm = () => {
    const numericAmount = parseFloat(amount);
    onTransferSuccess(numericAmount, `Pix enviado para ${recipientName}`, description || 'Transferência Pix');
    setStep('success');
  };

  const handleReset = () => {
    setPixKey('');
    setAmount('');
    setDescription('');
    setRecipientName('');
    setStep('input');
  };

  return (
    <div className="space-y-6 text-left max-w-xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Área Pix & Transferências</h2>
        <p className="text-xs text-gray-400">Envie dinheiro instantaneamente a qualquer hora, sem taxas.</p>
      </div>

      {step === 'input' && (
        <div className="space-y-6">
          {/* Form Card */}
          <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-5">
            {/* Pix Key Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Chave Pix ou Dados Bancários</label>
              <input
                type="text"
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
                placeholder="CPF, E-mail, Celular ou Chave Aleatória"
                className="w-full px-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
              />
            </div>

            {/* Amount Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Valor a Transferir</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-400 font-bold text-sm">R$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0,00"
                  step="0.01"
                  className="w-full pl-10 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
                />
              </div>
              <p className="text-[10px] text-gray-500">Saldo disponível: {formatCurrency(balance)}</p>
            </div>

            {/* Description Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Mensagem (Opcional)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Escreva uma mensagem para o destinatário"
                className="w-full px-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg shadow-[#00E676]/10 hover:shadow-[#00E676]/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              Continuar para Revisão
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Recent Contacts - Empty State */}
          <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 text-center py-8 space-y-3">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mx-auto text-gray-500">
              <Users size={18} />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white">Nenhum contato recente</h3>
              <p className="text-[10px] text-gray-500 mt-1 max-w-xs mx-auto">
                Seus contatos frequentes e transferências recentes aparecerão aqui para facilitar seus próximos envios.
              </p>
            </div>
          </div>
        </div>
      )}

      {step === 'review' && (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-2 text-[#00E676] mb-2">
            <button onClick={() => setStep('input')} className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
              <ArrowLeft size={16} />
            </button>
            <h3 className="font-bold text-lg text-white">Revise sua Transferência</h3>
          </div>

          <div className="space-y-4 bg-[#1A1A24]/50 p-4 rounded-2xl border border-white/5">
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-xs text-gray-400">Destinatário:</span>
              <span className="text-xs font-bold text-white">{recipientName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-xs text-gray-400">Chave Pix:</span>
              <span className="text-xs font-bold text-white">{pixKey}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-xs text-gray-400">Instituição:</span>
              <span className="text-xs font-bold text-white">NovaPay S.A.</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-xs text-gray-400">Mensagem:</span>
              <span className="text-xs font-bold text-white">{description || 'Sem mensagem'}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-xs text-gray-400">Valor:</span>
              <span className="text-sm font-black text-[#00E676]">{formatCurrency(parseFloat(amount))}</span>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg shadow-[#00E676]/10 hover:shadow-[#00E676]/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            Confirmar e Enviar Pix
            <Sparkles size={16} />
          </button>
        </div>
      )}

      {step === 'success' && (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-8 text-center space-y-6 relative overflow-hidden">
          {/* Confetti simulation background */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#00E676]/5 to-transparent pointer-events-none"></div>

          <div className="inline-flex p-4 bg-[#00E676]/10 text-[#00E676] rounded-full animate-bounce">
            <CheckCircle2 size={48} />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white">Pix Enviado com Sucesso!</h3>
            <p className="text-xs text-gray-400">O dinheiro já está na conta do destinatário.</p>
          </div>

          <div className="bg-[#1A1A24]/50 p-4 rounded-2xl border border-white/5 max-w-xs mx-auto text-left space-y-2">
            <p className="text-xs text-gray-400">Valor: <strong className="text-white">{formatCurrency(parseFloat(amount))}</strong></p>
            <p className="text-xs text-gray-400">Para: <strong className="text-white">{recipientName}</strong></p>
            <p className="text-xs text-gray-400">Data: <strong className="text-white">{new Date().toLocaleDateString('pt-BR')}</strong></p>
          </div>

          <button
            onClick={handleReset}
            className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all"
          >
            Realizar Nova Transferência
          </button>
        </div>
      )}
    </div>
  );
};

export default TransferScreen;