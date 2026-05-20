"use client";

import React, { useState } from 'react';
import { ShieldCheck, Lock, Sparkles, ArrowRight } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

interface PinSetupScreenProps {
  onPinCreated: (pin: string) => void;
}

const PinSetupScreen: React.FC<PinSetupScreenProps> = ({ onPinCreated }) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [step, setStep] = useState<'create' | 'confirm'>('create');

  const handleNumberClick = (num: number) => {
    if (step === 'create') {
      if (pin.length < 6) {
        setPin(prev => prev + num);
      }
    } else {
      if (confirmPin.length < 6) {
        setConfirmPin(prev => prev + num);
      }
    }
  };

  const handleDelete = () => {
    if (step === 'create') {
      setPin(prev => prev.slice(0, -1));
    } else {
      setConfirmPin(prev => prev.slice(0, -1));
    }
  };

  const handleContinue = () => {
    if (step === 'create') {
      if (pin.length < 6) {
        showError('Por favor, crie um PIN de 6 dígitos.');
        return;
      }
      setStep('confirm');
    } else {
      if (confirmPin.length < 6) {
        showError('Por favor, confirme seu PIN de 6 dígitos.');
        return;
      }
      if (pin !== confirmPin) {
        showError('Os PINs não coincidem. Tente novamente.');
        setConfirmPin('');
        return;
      }
      showSuccess('Senha de transação criada com sucesso! 🔒');
      onPinCreated(pin);
    }
  };

  const currentPinLength = step === 'create' ? pin.length : confirmPin.length;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#05120F] px-4 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F2C9]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00B0FF]/10 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md z-10">
        {/* Logo & Header */}
        <div className="text-center mb-6 flex flex-col items-center">
          <div className="inline-flex items-center justify-center p-1 bg-white/5 rounded-2xl shadow-lg shadow-[#00F2C9]/10 mb-3">
            <img src="/astropay-logo.png" alt="AstroPay Logo" className="w-12 h-12 object-contain rounded-xl" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Astro<span className="text-[#00F2C9]">Pay</span>
          </h1>
        </div>

        {/* PIN Setup Card */}
        <div className="glass-card rounded-3xl p-8 shadow-2xl border border-white/5 text-center space-y-6">
          <div className="inline-flex p-3 bg-[#00F2C9]/10 text-[#00F2C9] rounded-2xl">
            <Lock size={24} />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-white">
              {step === 'create' ? 'Crie sua Senha de Transação' : 'Confirme sua Senha'}
            </h2>
            <p className="text-xs text-gray-400 max-w-xs mx-auto">
              {step === 'create' 
                ? 'Crie uma senha numérica de 6 dígitos para autorizar Pix, transferências e pagamentos.' 
                : 'Digite novamente a senha de 6 dígitos para confirmar.'}
            </p>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 py-4">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${
                  i < currentPinLength 
                    ? 'bg-[#00F2C9] border-[#00F2C9] scale-110 shadow-[0_0_8px_#00F2C9]' 
                    : 'border-white/20 bg-transparent'
                }`}
              />
            ))}
          </div>

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-4 max-w-[280px] mx-auto">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => handleNumberClick(num)}
                className="w-14 h-14 rounded-full bg-[#0E1E1B] hover:bg-[#142B26] border border-white/5 text-lg font-bold text-white flex items-center justify-center transition-all active:scale-95"
              >
                {num}
              </button>
            ))}
            <button
              onClick={handleDelete}
              className="w-14 h-14 rounded-full text-xs font-bold text-rose-400 flex items-center justify-center hover:bg-rose-500/10 transition-all active:scale-95"
            >
              Apagar
            </button>
            <button
              onClick={() => handleNumberClick(0)}
              className="w-14 h-14 rounded-full bg-[#0E1E1B] hover:bg-[#142B26] border border-white/5 text-lg font-bold text-white flex items-center justify-center transition-all active:scale-95"
            >
              0
            </button>
            <button
              onClick={handleContinue}
              disabled={currentPinLength < 6}
              className="w-14 h-14 rounded-full bg-[#00F2C9] disabled:opacity-50 text-[#05120F] flex items-center justify-center hover:scale-105 transition-all active:scale-95"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PinSetupScreen;