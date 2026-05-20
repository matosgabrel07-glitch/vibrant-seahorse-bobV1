"use client";

import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, Sparkles, UserPlus } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onGoToRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onGoToRegister }) => {
  const [email, setEmail] = useState('demo@novapay.com');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showError('Por favor, preencha todos os campos.');
      return;
    }

    setIsLoading(true);

    // Simulate network request
    setTimeout(() => {
      // Check if credentials match demo or newly registered user in localStorage
      const storedState = localStorage.getItem('novapay_state');
      let authorized = false;

      if (email === 'demo@novapay.com' && password === '123456') {
        authorized = true;
      } else if (storedState) {
        try {
          const parsed = JSON.parse(storedState);
          if (parsed.user.email === email && password === '123456') {
            authorized = true;
          }
        } catch (e) {
          console.error(e);
        }
      }

      if (authorized) {
        showSuccess('Acesso autorizado! Bem-vindo ao AstroPay.');
        onLoginSuccess();
      } else {
        showError('E-mail ou senha incorretos. Use as credenciais de demonstração.');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#05120F] px-4 py-12 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F2C9]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00B0FF]/10 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md z-10">
        {/* Logo & Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="inline-flex items-center justify-center p-1 bg-white/5 rounded-3xl shadow-lg shadow-[#00F2C9]/10 mb-4">
            <img src="/astropay-logo.png" alt="AstroPay Logo" className="w-20 h-20 object-contain rounded-2xl" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">
            Astro<span className="text-[#00F2C9]">Pay</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 max-w-xs sm:max-w-sm leading-relaxed font-medium">
            Sua conta global multimoedas com segurança institucional, conversão instantânea e soluções financeiras de alta performance.
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/5">
          <h2 className="text-lg sm:text-xl font-bold text-white mb-6 text-left">Acesse sua conta</h2>

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">E-mail</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full pl-12 pr-4 py-3 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] focus:ring-1 focus:ring-[#00F2C9] transition-all"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Senha</label>
                <button
                  type="button"
                  onClick={() => showSuccess('Dica: Use a senha padrão 123456')}
                  className="text-xs text-[#00B0FF] hover:underline"
                >
                  Esqueceu a senha?
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  <Lock size={18} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] focus:ring-1 focus:ring-[#00F2C9] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg shadow-[#00F2C9]/10 hover:shadow-[#00F2C9]/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-[#05120F] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  Entrar com Segurança
                  <Sparkles size={16} />
                </>
              )}
            </button>
          </form>

          {/* Create Account Button */}
          <div className="mt-4 pt-4 border-t border-white/5 text-center">
            <button
              onClick={onGoToRegister}
              className="text-xs font-bold text-[#00F2C9] hover:underline flex items-center gap-1.5 mx-auto"
            >
              <UserPlus size={14} />
              Não tem conta? Criar conta premium
            </button>
          </div>

          {/* Demo Credentials Info */}
          <div className="mt-6 p-4 bg-[#0E1E1B]/80 border border-white/5 rounded-2xl text-left">
            <p className="text-xs font-bold text-[#00F2C9] mb-1 flex items-center gap-1">
              <Sparkles size={12} />
              Acesso de Demonstração
            </p>
            <p className="text-xs text-gray-400">
              Use as credenciais pré-preenchidas ou clique em "Criar conta" para simular o onboarding completo.
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-500 mt-8">
          Protegido por criptografia de ponta a ponta. AstroPay S.A.
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;