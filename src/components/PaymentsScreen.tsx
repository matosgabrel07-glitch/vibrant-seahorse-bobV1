"use client";

import React, { useState } from 'react';
import { 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  QrCode, 
  ArrowRight,
  Clock,
  Camera,
  Lock,
  X,
  Sparkles,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface PaymentsScreenProps {
  balance: number;
  onPaymentSuccess: (amount: number, title: string) => void;
}

const OPEN_BILLS = [
  { id: 'bill-1', title: 'Condomínio Edifício Premium', amount: 450.00, dueDate: '15/11/2025', status: 'aberto' },
  { id: 'bill-2', title: 'Plano de Saúde Unimed', amount: 380.00, dueDate: '20/11/2025', status: 'aberto' },
];

const PaymentsScreen: React.FC<PaymentsScreenProps> = ({ balance, onPaymentSuccess }) => {
  const [barcode, setBarcode] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Scanner simulation states
  const [showScanner, setShowScanner] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  // PIN Confirmation Modal states
  const [showPinModal, setShowPinModal] = useState(false);
  const [pin, setPin] = useState('');
  const [pendingPayment, setPendingPayment] = useState<{ amount: number; title: string } | null>(null);

  // Simulate Barcode Scanner
  const handleStartScanner = () => {
    setShowScanner(true);
    setIsScanning(true);
    
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      setBarcode('34191.79001 01043.513184 91020.150008 7 90000000012050');
      showSuccess('Código de barras escaneado com sucesso! 📸');
      setShowScanner(false);
    }, 3000);
  };

  const handlePayBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcode) {
      showError('Por favor, insira o código de barras.');
      return;
    }

    const amount = 120.50; // Simulated bill amount
    if (amount > balance) {
      showError('Saldo insuficiente para realizar este pagamento.');
      return;
    }

    // Open PIN confirmation modal
    setPendingPayment({ amount, title: 'Pagamento de Boleto' });
    setShowPinModal(true);
  };

  const handlePayBillClick = (bill: typeof OPEN_BILLS[0]) => {
    if (bill.amount > balance) {
      showError('Saldo insuficiente para pagar este boleto.');
      return;
    }

    // Open PIN confirmation modal
    setPendingPayment({ amount: bill.amount, title: bill.title });
    setShowPinModal(true);
  };

  const handlePinNumberClick = (num: number) => {
    if (pin.length < 6) {
      setPin(prev => prev + num);
    }
  };

  const handlePinDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleConfirmPinPayment = () => {
    if (pin.length < 6) {
      showError('Por favor, insira sua senha de 6 dígitos.');
      return;
    }

    // Simulate PIN validation (accepts any 6 digits for demo)
    setIsLoading(true);
    setShowPinModal(false);

    setTimeout(() => {
      if (pendingPayment) {
        onPaymentSuccess(pendingPayment.amount, pendingPayment.title);
        showSuccess(`Pagamento de ${formatCurrency(pendingPayment.amount)} realizado com sucesso! 📄`);
      }
      setBarcode('');
      setPin('');
      setPendingPayment(null);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 text-left max-w-xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Pagamento de Contas</h2>
        <p className="text-xs text-gray-400">Pague boletos, contas de consumo e agende pagamentos com facilidade.</p>
      </div>

      {/* Barcode Payment Form */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-5">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pagar com Código de Barras</h3>
          <button
            onClick={handleStartScanner}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00F2C9]/10 hover:bg-[#00F2C9]/20 border border-[#00F2C9]/20 rounded-xl text-[11px] font-bold text-[#00F2C9] transition-all"
          >
            <Camera size={14} />
            Escanear com a Câmera
          </button>
        </div>

        <form onSubmit={handlePayBarcodeSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Código de Barras</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-gray-500">
                <QrCode size={18} />
              </span>
              <input
                type="text"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="34191.79001 01043.513184 91020.150008 7 90000000012050"
                className="w-full pl-12 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Agendar para (Opcional)</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-gray-500">
                <Calendar size={18} />
              </span>
              <input
                type="date"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-[#0A0A0F] border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                Confirmar Pagamento
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Open Bills */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Boletos em Aberto</h3>
        <div className="space-y-3">
          {OPEN_BILLS.map((bill) => (
            <div key={bill.id} className="flex items-center justify-between p-4 bg-[#1A1A24]/50 border border-white/5 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl">
                  <AlertCircle size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{bill.title}</p>
                  <p className="text-[10px] text-gray-500">Vence em {bill.dueDate}</p>
                </div>
              </div>

              <div className="text-right flex items-center gap-3">
                <div>
                  <p className="text-xs font-bold text-white">{formatCurrency(bill.amount)}</p>
                </div>
                <button
                  onClick={() => handlePayBillClick(bill)}
                  className="px-3 py-1.5 bg-[#00F2C9] text-[#0A0A0F] font-bold rounded-lg text-[10px] hover:scale-105 transition-all"
                >
                  Pagar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Simulated Camera Scanner Modal */}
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
              <h3 className="text-lg font-bold text-white">Leitor de Código de Barras</h3>
              <p className="text-xs text-gray-400">Aponte a câmera para o código de barras do boleto.</p>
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
              <div className="absolute w-4/5 h-1/3 border-2 border-dashed border-[#00F2C9]/50 rounded-lg flex items-center justify-center">
                <span className="text-[10px] text-[#00F2C9] font-bold bg-black/80 px-2 py-1 rounded">Alinhar Código</span>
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

      {/* Secure PIN Confirmation Modal */}
      {showPinModal && pendingPayment && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0E1E1B] border border-white/10 rounded-3xl max-w-sm w-full p-6 relative overflow-hidden text-center space-y-6">
            <button 
              onClick={() => { setShowPinModal(false); setPin(''); }}
              className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            <div className="inline-flex p-3 bg-[#00F2C9]/10 text-[#00F2C9] rounded-2xl">
              <Lock size={24} />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">Confirmar Transação</h3>
              <p className="text-xs text-gray-400">
                Autorize o pagamento de <strong className="text-white">{formatCurrency(pendingPayment.amount)}</strong> para <strong className="text-white">{pendingPayment.title}</strong>.
              </p>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-3 py-2">
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-3 h-3 rounded-full border transition-all duration-200 ${
                    i < pin.length 
                      ? 'bg-[#00F2C9] border-[#00F2C9] scale-110 shadow-[0_0_8px_#00F2C9]' 
                      : 'border-white/20 bg-transparent'
                  }`}
                />
              ))}
            </div>

            {/* Numeric Keypad */}
            <div className="grid grid-cols-3 gap-3 max-w-[240px] mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handlePinNumberClick(num)}
                  className="w-12 h-12 rounded-full bg-[#05120F] hover:bg-[#142B26] border border-white/5 text-base font-bold text-white flex items-center justify-center transition-all active:scale-95"
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                onClick={handlePinDelete}
                className="w-12 h-12 rounded-full text-[10px] font-bold text-rose-400 flex items-center justify-center hover:bg-rose-500/10 transition-all active:scale-95"
              >
                Apagar
              </button>
              <button
                type="button"
                onClick={() => handlePinNumberClick(0)}
                className="w-12 h-12 rounded-full bg-[#05120F] hover:bg-[#142B26] border border-white/5 text-base font-bold text-white flex items-center justify-center transition-all active:scale-95"
              >
                0
              </button>
              <button
                type="button"
                onClick={handleConfirmPinPayment}
                disabled={pin.length < 6}
                className="w-12 h-12 rounded-full bg-[#00F2C9] disabled:opacity-50 text-[#05120F] flex items-center justify-center hover:scale-105 transition-all active:scale-95"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentsScreen;