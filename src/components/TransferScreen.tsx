"use client";

import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  QrCode, 
  Sparkles, 
  User, 
  ArrowLeft,
  Smartphone,
  Mail,
  FileText,
  Camera,
  ShieldCheck,
  X,
  Users,
  Download,
  Share2
} from 'lucide-react';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface TransferScreenProps {
  balance: number;
  onTransferSuccess: (amount: number, title: string, description: string) => void;
}

type KeyType = 'cpf' | 'phone' | 'email' | 'random';

const TransferScreen: React.FC<TransferScreenProps> = ({ balance, onTransferSuccess }) => {
  const [step, setStep] = useState<'input' | 'review' | 'success'>('input');
  const [keyType, setKeyType] = useState<KeyType>('cpf');
  const [pixKey, setPixKey] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [recipientName, setRecipientName] = useState('');
  
  // Receipt details generated on success
  const [receiptDate, setReceiptDate] = useState('');
  const [receiptTime, setReceiptTime] = useState('');
  const [transactionId, setTransactionId] = useState('');

  // Scanner simulation states
  const [showScanner, setShowScanner] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const placeholders: Record<KeyType, string> = {
    cpf: '000.000.000-00',
    phone: '(11) 99999-9999',
    email: 'exemplo@email.com',
    random: '32caracteres-letras-e-numeros'
  };

  const handleKeyTypeChange = (type: KeyType) => {
    setKeyType(type);
    setPixKey('');
  };

  // Formatters
  const handlePixKeyChange = (val: string) => {
    if (keyType === 'cpf') {
      const clean = val.replace(/\D/g, '').slice(0, 11);
      let formatted = clean;
      if (clean.length > 9) {
        formatted = `${clean.slice(0, 3)}.${clean.slice(3, 6)}.${clean.slice(6, 9)}-${clean.slice(9, 11)}`;
      } else if (clean.length > 6) {
        formatted = `${clean.slice(0, 3)}.${clean.slice(3, 6)}.${clean.slice(6)}`;
      } else if (clean.length > 3) {
        formatted = `${clean.slice(0, 3)}.${clean.slice(3)}`;
      }
      setPixKey(formatted);
    } else if (keyType === 'phone') {
      const clean = val.replace(/\D/g, '').slice(0, 11);
      let formatted = '';
      if (clean.length > 0) formatted += `(${clean.slice(0, 2)}`;
      if (clean.length > 2) formatted += `) ${clean.slice(2, 7)}`;
      if (clean.length > 7) formatted += `-${clean.slice(7, 11)}`;
      setPixKey(formatted || clean);
    } else {
      setPixKey(val);
    }
  };

  const handleQuickAmount = (val: number) => {
    setAmount(val.toString());
  };

  const handleUseFullBalance = () => {
    if (balance <= 0) {
      showError('Você não possui saldo disponível.');
      return;
    }
    setAmount(balance.toString());
    showSuccess('Saldo total selecionado!');
  };

  const handleStartScanner = () => {
    setShowScanner(true);
    setIsScanning(true);
    
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      setKeyType('random');
      setPixKey('e5b89c21-7fd7-4e5c-a040-6a7443583d76');
      setAmount('100.00');
      setRecipientName('AstroPay Merchant S.A.');
      setDescription('Pagamento via QR Code');
      showSuccess('QR Code Pix escaneado com sucesso! 📸');
      setShowScanner(false);
    }, 2500);
  };

  const handleNext = () => {
    if (!pixKey) {
      showError('Por favor, insira uma chave Pix.');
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
    if (!recipientName.trim()) {
      showError('Por favor, insira o nome do destinatário.');
      return;
    }

    setStep('review');
  };

  const handleConfirm = () => {
    const numericAmount = parseFloat(amount);
    onTransferSuccess(numericAmount, `Pix enviado para ${recipientName}`, description || 'Transferência Pix');
    
    // Generate receipt details
    const now = new Date();
    setReceiptDate(now.toLocaleDateString('pt-BR'));
    setReceiptTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    
    // Generate a realistic Pix End-to-End ID
    const randomHex = Array.from({ length: 28 }, () => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase();
    setTransactionId(`E33600000${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${randomHex.slice(0, 15)}`);
    
    setStep('success');
  };

  const handleReset = () => {
    setPixKey('');
    setAmount('');
    setDescription('');
    setRecipientName('');
    setStep('input');
  };

  const handleDownloadReceipt = () => {
    showSuccess('Comprovante de Pix salvo na galeria! 📄');
  };

  return (
    <div className="space-y-6 text-left max-w-xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-black text-white">Área Pix & Transferências</h2>
          <p className="text-xs text-gray-400">Envie dinheiro instantaneamente a qualquer hora, sem taxas.</p>
        </div>
        {step === 'input' && (
          <button
            onClick={handleStartScanner}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#00F2C9]/10 hover:bg-[#00F2C9]/20 border border-[#00F2C9]/20 rounded-xl text-xs font-bold text-[#00F2C9] transition-all shadow-lg shadow-[#00F2C9]/5"
          >
            <Camera size={14} />
            Ler QR Code
          </button>
        )}
      </div>

      {step === 'input' && (
        <div className="space-y-6">
          {/* Form Card */}
          <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F2C9]/5 rounded-full blur-[40px] pointer-events-none"></div>

            {/* Key Type Selector Pills */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Tipo de Chave Pix</label>
              <div className="grid grid-cols-4 gap-2">
                {(['cpf', 'phone', 'email', 'random'] as KeyType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleKeyTypeChange(type)}
                    className={`py-2 rounded-xl text-[10px] font-bold border transition-all ${
                      keyType === type 
                        ? 'bg-[#00F2C9]/10 border-[#00F2C9] text-[#00F2C9]' 
                        : 'bg-[#1A1A24] border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {type === 'cpf' ? 'CPF' : type === 'phone' ? 'Celular' : type === 'email' ? 'E-mail' : 'Aleatória'}
                  </button>
                ))}
              </div>
            </div>

            {/* Pix Key Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Chave Pix</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  {keyType === 'cpf' && <FileText size={16} />}
                  {keyType === 'phone' && <Smartphone size={16} />}
                  {keyType === 'email' && <Mail size={16} />}
                  {keyType === 'random' && <QrCode size={16} />}
                </span>
                <input
                  type="text"
                  value={pixKey}
                  onChange={(e) => handlePixKeyChange(e.target.value)}
                  placeholder={placeholders[keyType]}
                  className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                />
              </div>
            </div>

            {/* Recipient Name Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Nome do Destinatário</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  <User size={16} />
                </span>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Ex: João da Silva, Mercado Central, etc."
                  className="w-full pl-11 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                  required
                />
              </div>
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
                  className="w-full pl-10 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                />
              </div>
              
              {/* Quick Amount Selectors */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[20, 50, 100].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleQuickAmount(val)}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-[10px] font-bold text-gray-300 transition-all"
                  >
                    + R$ {val}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleUseFullBalance}
                  className="px-3 py-1.5 bg-[#00F2C9]/10 hover:bg-[#00F2C9]/20 border border-[#00F2C9]/20 rounded-lg text-[10px] font-bold text-[#00F2C9] transition-all ml-auto"
                >
                  Usar Saldo Total
                </button>
              </div>
              <p className="text-[10px] text-gray-500 pt-1">Saldo disponível: {formatCurrency(balance)}</p>
            </div>

            {/* Description Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Mensagem (Opcional)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Escreva uma mensagem para o destinatário"
                className="w-full px-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-base md:text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              Continuar para Revisão
              <ArrowRight size={16} />
            </button>

            {/* Central Bank Security Badge */}
            <div className="flex items-center justify-center gap-1.5 pt-2 border-t border-white/5 text-[9px] text-gray-500">
              <ShieldCheck size={12} className="text-[#00F2C9]" />
              <span>Transação Pix segura e regulamentada pelo Banco Central do Brasil.</span>
            </div>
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
          <div className="flex items-center gap-2 text-[#00F2C9] mb-2">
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
              <span className="text-xs font-bold text-white">AstroPay S.A.</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-xs text-gray-400">Mensagem:</span>
              <span className="text-xs font-bold text-white">{description || 'Sem mensagem'}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-xs text-gray-400">Valor:</span>
              <span className="text-sm font-black text-[#00F2C9]">{formatCurrency(parseFloat(amount))}</span>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            Confirmar e Enviar Pix
            <Sparkles size={16} />
          </button>
        </div>
      )}

      {step === 'success' && (
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-8 text-center space-y-6 relative overflow-hidden">
          {/* Confetti simulation background */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#00F2C9]/5 to-transparent pointer-events-none"></div>

          <div className="inline-flex p-4 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full animate-bounce">
            <CheckCircle2 size={48} />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white">Pix Enviado com Sucesso!</h3>
            <p className="text-xs text-gray-400">O dinheiro já está na conta do destinatário.</p>
          </div>

          {/* Highly Professional Pix Receipt */}
          <div className="bg-[#1A1A24]/80 border border-white/5 rounded-2xl p-5 text-left space-y-4 max-w-md mx-auto shadow-xl">
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Comprovante de Transação</span>
              <span className="text-[10px] font-bold text-[#00F2C9] bg-[#00F2C9]/10 px-2 py-0.5 rounded-full">Pix</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Valor:</span>
                <span className="font-black text-[#00F2C9]">{formatCurrency(parseFloat(amount))}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Para:</span>
                <span className="font-bold text-white">{recipientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Chave Pix:</span>
                <span className="font-mono text-white">{pixKey}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Instituição:</span>
                <span className="font-bold text-white">AstroPay S.A.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Data:</span>
                <span className="font-bold text-white">{receiptDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Hora:</span>
                <span className="font-bold text-white">{receiptTime}</span>
              </div>
              <div className="space-y-1 pt-2 border-t border-white/5">
                <span className="text-[10px] text-gray-500 block">ID da Transação (End-to-End):</span>
                <span className="text-[10px] font-mono text-gray-300 break-all select-all">{transactionId}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleDownloadReceipt}
                className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[11px] font-bold text-white transition-all flex items-center justify-center gap-1.5"
              >
                <Download size={12} />
                Salvar
              </button>
              <button
                onClick={() => showSuccess('Link do comprovante copiado! 📋')}
                className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[11px] font-bold text-white transition-all flex items-center justify-center gap-1.5"
              >
                <Share2 size={12} />
                Compartilhar
              </button>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all"
          >
            Realizar Nova Transferência
          </button>
        </div>
      )}

      {/* Simulated QR Code Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#0E1E1B] border border-white/10 rounded-3xl max-w-md w-full p-6 relative overflow-hidden text-center space-y-6">
            <button 
              onClick={() => setShowScanner(false)}
              className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">Leitor de QR Code Pix</h3>
              <p className="text-xs text-gray-400">Aponte a câmera para o QR Code Pix do recebedor.</p>
            </div>

            {/* Scanner Viewport */}
            <div className="relative w-full h-64 bg-black rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
              {/* Laser Line */}
              {isScanning && (
                <div className="absolute inset-x-0 h-1 bg-[#00F2C9] shadow-[0_0_15px_#00F2C9] animate-pulse top-0 z-20" style={{
                  animation: 'scan 2s infinite ease-in-out'
                }}></div>
              )}

              {/* Target Frame */}
              <div className="absolute w-48 h-48 border-2 border-dashed border-[#00F2C9]/50 rounded-2xl flex items-center justify-center">
                <span className="text-[10px] text-[#00F2C9] font-bold bg-black/80 px-2.5 py-1 rounded-lg">Alinhar QR Code</span>
              </div>

              <div className="text-center space-y-2 z-10">
                <Camera size={32} className="text-gray-500 mx-auto animate-bounce" />
                <p className="text-[10px] text-gray-400">Simulando captura de câmera...</p>
              </div>
            </div>

            <style>{`
              @keyframes scan {
                0% { top: 10%; }
                50% { top: 90%; }
                100% { top: 10%; }
              }
            `}</style>

            <button
              onClick={() => setShowScanner(false)}
              className="w-full py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransferScreen;