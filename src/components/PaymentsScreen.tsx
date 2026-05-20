"use client";

import React, { useState } from 'react';
import { 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  QrCode, 
  ArrowRight,
  Clock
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

  const handlePayBarcode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcode) {
      showError('Por favor, insira o código de barras.');
      return;
    }

    setIsLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      const amount = 120.50; // Simulated bill amount
      if (amount > balance) {
        showError('Saldo insuficiente para realizar este pagamento.');
        setIsLoading(false);
        return;
      }

      onPaymentSuccess(amount, 'Pagamento de Boleto');
      showSuccess('Boleto pago com sucesso! 📄');
      setBarcode('');
      setIsLoading(false);
    }, 1500);
  };

  const handlePayBill = (bill: typeof OPEN_BILLS[0]) => {
    if (bill.amount > balance) {
      showError('Saldo insuficiente para pagar este boleto.');
      return;
    }

    onPaymentSuccess(bill.amount, bill.title);
    showSuccess(`Boleto "${bill.title}" pago com sucesso!`);
  };

  return (
    <div className="space-y-6 text-left max-w-xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Pagamento de Contas</h2>
        <p className="text-xs text-gray-400">Pague boletos, contas de consumo e agende pagamentos com facilidade.</p>
      </div>

      {/* Barcode Payment Form */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Pagar com Código de Barras</h3>
        <form onSubmit={handlePayBarcode} className="space-y-4">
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
                className="w-full pl-12 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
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
                className="w-full pl-12 pr-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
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
                  onClick={() => handlePayBill(bill)}
                  className="px-3 py-1.5 bg-[#00E676] text-[#0A0A0F] font-bold rounded-lg text-[10px] hover:scale-105 transition-all"
                >
                  Pagar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentsScreen;