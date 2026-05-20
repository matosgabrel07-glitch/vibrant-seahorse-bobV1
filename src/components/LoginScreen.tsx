"use client";

import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, Globe, Shield } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onGoToRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onGoToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState('PT');

  const handleQuickDemoAccess = () => {
    setEmail('demo@novapay.com');
    setPassword('123456');
    showSuccess('Credenciais de demonstração preenchidas! 🚀');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showError('Por favor, preencha todos os campos.');
      return;
    }

    setIsLoading(true);

    // Simulate network request
    setTimeout(() => {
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
        showError('E-mail ou senha incorretos.');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#05120F] px-4 py-8 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F2C9]/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00B0FF]/5 blur-[120px] pointer-events-none"></div>

      {/* Top Bar with Language Selector */}
      <div className="w-full max-w-md mx-auto flex justify-end z-10">
        <div className="flex items-center gap-1.5 bg-white/5 border border-white/5 rounded-full px-3 py-1.5 text-xs text-gray-400">
          <Globe size={12} />
          <button 
            onClick={() => { setLanguage('PT'); showSuccess('Idioma alterado para Português'); }} 
            className={`hover:text-white transition-colors ${language === 'PT' ? 'text-[#00F2C9] font-bold' : ''}`}
          >
            PT
          </button>
          <span className="text-white/10">|</span>
          <button 
            onClick={() => { setLanguage('EN'); showSuccess('Language changed to English'); }} 
            className={`hover:text-white transition-colors ${language === 'EN' ? 'text-[#00F2C9] font-bold' : ''}`}
          >
            EN
          </button>
          <span className="text-white/10">|</span>
          <button 
            onClick={() => { setLanguage('ES'); showSuccess('Idioma cambiado a Español'); }} 
            className={`hover:text-white transition-colors ${language === 'ES' ? 'text-[#00F2C9] font-bold' : ''}`}
          >
            ES
          </button>
        </div>
      </div>

      {/* Main Card Container */}
      <div className="w-full max-w-md mx-auto z-10 my-auto py-6">
        {/* Logo & Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="inline-flex items-center justify-center p-1 bg-white/5 rounded-3xl shadow-lg shadow-[#00F2C9]/5 mb-4">
            <img src="/astropay-logo.png" alt="AstroPay Logo" className="w-16 h-16 object-contain rounded-2xl" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Astro<span className="text-[#00F2C9]">Pay</span>
          </h1>
          <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed font-medium">
            Acesse sua carteira digital global. Envie, receba e gerencie suas moedas em um só lugar.
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/5">
          <h2 className="text-lg font-bold text-white mb-6 text-left">Acesse sua conta</h2>

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">E-mail</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@gmail.com"
                  className="w-full pl-11 pr-4 py-3 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00F2C9] focus:ring-1 focus:ring-[#00F2C9] transition-all"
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
                  onClick={() => showSuccess('Instruções de recuperação enviadas para o seu e-mail cadastrado.')}
                  className="text-xs text-[#00B0FF] hover:underline"
                >
                  Esqueceu a senha?
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00F2C9] focus:ring-1 focus:ring-[#00F2C9] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center gap-2 py-1">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/10 bg-[#0E1E1B] text-[#00F2C9] focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs text-gray-400 cursor-pointer select-none">
                Lembrar meu e-mail neste dispositivo
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-[#05120F] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Entrar"
              )}
            </button>
          </form>

          {/* Quick Demo Access Box */}
          <div className="mt-6 p-3.5 bg-[#0E1E1B] border border-[#00F2C9]/10 rounded-2xl text-left space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-[#00F2C9] uppercase tracking-wider">Acesso Rápido (Demo)</span>
              <span className="w-1.5 h-1.5 bg-[#00F2C9] rounded-full animate-pulse"></span>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              Clique no botão abaixo para preencher automaticamente as credenciais de teste do sistema.
            </p>
            <button
              onClick={handleQuickDemoAccess}
              className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[10px] font-bold text-white transition-all"
            >
              Preencher Credenciais de Teste
            </button>
          </div>

          {/* Create Account Button */}
          <div className="mt-6 pt-4 border-t border-white/5 text-center">
            <button
              onClick={onGoToRegister}
              className="text-xs font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 mx-auto"
            >
              Novo no AstroPay? <span className="text-[#00F2C9] hover:underline">Abra sua conta</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer with Regulatory Info */}
      <div className="w-full max-w-md mx-auto text-center z-10 pt-4 border-t border-white/5">
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 mb-1">
          <Shield size={10} />
          <span>Conexão segura SSL de 256 bits</span>
        </div>
        <p className="text-[9px] text-gray-600 leading-relaxed">
          AstroPay S.A. é uma instituição de pagamento autorizada e regulada pelas normas financeiras vigentes. Todos os fundos dos clientes são mantidos em contas de custódia segregadas.
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;