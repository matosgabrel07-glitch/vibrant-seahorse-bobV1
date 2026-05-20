"use client";

import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  FileText, 
  Camera, 
  Upload, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Flame,
  ShieldCheck,
  ScanFace
} from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { UserProfile, BankState } from '@/utils/mockData';

interface RegisterScreenProps {
  onRegisterSuccess: (newUser: UserProfile, password: string) => void;
  onBackToLogin: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onRegisterSuccess, onBackToLogin }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  
  // Step 1: Personal Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Step 2: RG Upload
  const [rgFront, setRgFront] = useState<string | null>(null);
  const [rgBack, setRgBack] = useState<string | null>(null);

  // Step 3: Facial Confirmation
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [selfie, setSelfie] = useState<string | null>(null);

  // Format CPF helper
  const handleCpfChange = (val: string) => {
    const clean = val.replace(/\D/g, '');
    let formatted = clean;
    if (clean.length > 3) formatted = clean.slice(0, 3) + '.' + clean.slice(3);
    if (clean.length > 6) formatted = formatted.slice(0, 7) + '.' + formatted.slice(6);
    if (clean.length > 9) formatted = formatted.slice(0, 11) + '-' + formatted.slice(9, 11);
    setCpf(formatted.slice(0, 14));
  };

  // Format Phone helper
  const handlePhoneChange = (val: string) => {
    const clean = val.replace(/\D/g, '');
    let formatted = clean;
    if (clean.length > 0) formatted = '(' + clean;
    if (clean.length > 2) formatted = formatted.slice(0, 3) + ') ' + formatted.slice(3);
    if (clean.length > 7) formatted = formatted.slice(0, 10) + '-' + formatted.slice(10, 14);
    setPhone(formatted.slice(0, 15));
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !cpf || !phone || !password) {
      showError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    if (cpf.length < 14) {
      showError('Por favor, insira um CPF válido.');
      return;
    }
    setStep(2);
  };

  const handleRgUpload = (side: 'front' | 'back') => {
    // Simulate file upload with premium placeholder images
    const simulatedUrl = side === 'front' 
      ? 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=400&auto=format&fit=crop&q=60'
      : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=60';
    
    if (side === 'front') {
      setRgFront(simulatedUrl);
      showSuccess('Frente do RG carregada com sucesso!');
    } else {
      setRgBack(simulatedUrl);
      showSuccess('Verso do RG carregado com sucesso!');
    }
  };

  const handleStep2Submit = () => {
    if (!rgFront || !rgBack) {
      showError('Por favor, envie as fotos da frente e do verso do seu RG.');
      return;
    }
    setStep(3);
  };

  const startFacialScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    
    // Simulate facial scanning animation
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      setSelfie('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');
      showSuccess('Biometria facial confirmada com sucesso! Rosto verificado.');
    }, 3000);
  };

  const handleStep3Submit = () => {
    if (!scanComplete) {
      showError('Por favor, realize a confirmação facial antes de prosseguir.');
      return;
    }
    setStep(4);
  };

  const handleFinishRegistration = () => {
    const newUser: UserProfile = {
      name,
      email,
      cpf,
      phone,
      avatar: selfie || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      twoFactor: true,
      notifyEmail: true,
      notifyPush: true,
      pixKeys: [cpf, email]
    };
    onRegisterSuccess(newUser, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0F] px-4 py-12 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00E676]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00B0FF]/10 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-xl z-10">
        {/* Logo & Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-2.5 bg-gradient-primary rounded-2xl shadow-lg shadow-[#00E676]/20 mb-3">
            <Flame className="text-[#0A0A0F]" size={28} />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Nova<span className="text-[#00E676]">Pay</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Abra sua conta premium em poucos minutos com segurança máxima.
          </p>
        </div>

        {/* Progress Steps Indicator */}
        <div className="flex justify-between items-center mb-8 max-w-md mx-auto px-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === s 
                  ? 'bg-gradient-primary text-[#0A0A0F] scale-110 shadow-lg shadow-[#00E676]/20' 
                  : step > s 
                    ? 'bg-[#00E676]/20 text-[#00E676] border border-[#00E676]/30' 
                    : 'bg-[#13131A] text-gray-500 border border-white/5'
              }`}>
                {step > s ? '✓' : s}
              </div>
              {s < 4 && (
                <div className={`h-[2px] w-12 sm:w-16 mx-2 transition-all ${
                  step > s ? 'bg-[#00E676]' : 'bg-white/5'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Registration Card */}
        <div className="glass-card rounded-3xl p-8 shadow-2xl border border-white/5 text-left">
          
          {/* STEP 1: Personal Info */}
          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-5">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <User size={18} className="text-[#00E676]" />
                  Dados Pessoais
                </h2>
                <button 
                  type="button" 
                  onClick={onBackToLogin}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft size={14} /> Voltar ao Login
                </button>
              </div>

              <div className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Nome Completo</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500">
                      <User size={16} />
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full pl-11 pr-4 py-2.5 bg-[#13131A] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">E-mail</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500">
                      <Mail size={16} />
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full pl-11 pr-4 py-2.5 bg-[#13131A] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* CPF */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">CPF</label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-gray-500">
                        <FileText size={16} />
                      </span>
                      <input
                        type="text"
                        value={cpf}
                        onChange={(e) => handleCpfChange(e.target.value)}
                        placeholder="000.000.000-00"
                        className="w-full pl-11 pr-4 py-2.5 bg-[#13131A] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Celular</label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-gray-500">
                        <User size={16} />
                      </span>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="w-full pl-11 pr-4 py-2.5 bg-[#13131A] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Senha de Acesso</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Crie uma senha forte"
                    className="w-full px-4 py-2.5 bg-[#13131A] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00E676] transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-4"
              >
                Próximo Passo: Documentos
                <ArrowRight size={16} />
              </button>
            </form>
          )}

          {/* STEP 2: RG Document Upload */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText size={18} className="text-[#00B0FF]" />
                  Envio do RG / CNH
                </h2>
                <button 
                  onClick={() => setStep(1)}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft size={14} /> Voltar
                </button>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                Para garantir a segurança da sua conta, precisamos de uma foto nítida do seu documento de identidade (RG ou CNH).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* RG Front */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400">Frente do Documento</label>
                  <div 
                    onClick={() => handleRgUpload('front')}
                    className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all min-h-[160px] ${
                      rgFront ? 'border-[#00E676]/50 bg-[#00E676]/5' : 'border-white/10 hover:border-[#00B0FF]/50 bg-[#13131A]'
                    }`}
                  >
                    {rgFront ? (
                      <>
                        <img src={rgFront} alt="Frente do RG" className="w-full h-24 object-cover rounded-lg" />
                        <span className="text-[10px] text-[#00E676] font-bold">✓ Foto Carregada</span>
                      </>
                    ) : (
                      <>
                        <div className="p-3 bg-white/5 rounded-xl text-gray-400">
                          <Upload size={20} />
                        </div>
                        <span className="text-xs font-bold text-gray-300">Enviar Frente</span>
                        <span className="text-[9px] text-gray-500">Clique para simular envio</span>
                      </>
                    )}
                  </div>
                </div>

                {/* RG Back */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400">Verso do Documento</label>
                  <div 
                    onClick={() => handleRgUpload('back')}
                    className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all min-h-[160px] ${
                      rgBack ? 'border-[#00E676]/50 bg-[#00E676]/5' : 'border-white/10 hover:border-[#00B0FF]/50 bg-[#13131A]'
                    }`}
                  >
                    {rgBack ? (
                      <>
                        <img src={rgBack} alt="Verso do RG" className="w-full h-24 object-cover rounded-lg" />
                        <span className="text-[10px] text-[#00E676] font-bold">✓ Foto Carregada</span>
                      </>
                    ) : (
                      <>
                        <div className="p-3 bg-white/5 rounded-xl text-gray-400">
                          <Upload size={20} />
                        </div>
                        <span className="text-xs font-bold text-gray-300">Enviar Verso</span>
                        <span className="text-[9px] text-gray-500">Clique para simular envio</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={handleStep2Submit}
                className="w-full py-3 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-4"
              >
                Próximo Passo: Confirmação Facial
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* STEP 3: Facial Confirmation */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <ScanFace size={18} className="text-purple-400" />
                  Confirmação Facial
                </h2>
                <button 
                  onClick={() => setStep(2)}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft size={14} /> Voltar
                </button>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                Posicione seu rosto no centro da câmera para realizar a validação biométrica de segurança.
              </p>

              {/* Simulated Camera Scanner */}
              <div className="relative w-full max-w-[280px] h-[280px] mx-auto rounded-full border-4 border-white/10 overflow-hidden bg-[#0A0A0F] flex items-center justify-center">
                {isScanning && (
                  <div className="absolute inset-x-0 h-1 bg-[#00E676] shadow-[0_0_15px_#00E676] animate-pulse top-0" style={{
                    animation: 'scan 2s infinite ease-in-out'
                  }}></div>
                )}

                {scanComplete ? (
                  <img src={selfie!} alt="Selfie" className="w-full h-full object-cover" />
                ) : isScanning ? (
                  <div className="text-center space-y-2 z-10">
                    <ScanFace size={48} className="text-[#00E676] mx-auto animate-pulse" />
                    <p className="text-xs font-bold text-[#00E676]">Analisando biometria...</p>
                  </div>
                ) : (
                  <div className="text-center space-y-3 z-10 p-4">
                    <Camera size={40} className="text-gray-500 mx-auto" />
                    <p className="text-xs text-gray-400">Clique no botão abaixo para iniciar a verificação facial.</p>
                  </div>
                )}
              </div>

              <style>{`
                @keyframes scan {
                  0% { top: 0%; }
                  50% { top: 100%; }
                  100% { top: 0%; }
                }
              `}</style>

              <div className="flex gap-3">
                <button
                  onClick={startFacialScan}
                  disabled={isScanning}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2"
                >
                  <Camera size={16} />
                  {scanComplete ? 'Refazer Foto' : 'Iniciar Scanner'}
                </button>
                
                <button
                  onClick={handleStep3Submit}
                  disabled={!scanComplete}
                  className="flex-1 py-3 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl text-xs hover:scale-[1.01] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  Confirmar Rosto
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success & Finish */}
          {step === 4 && (
            <div className="text-center space-y-6 py-4">
              <div className="inline-flex p-4 bg-[#00E676]/10 text-[#00E676] rounded-full animate-bounce">
                <ShieldCheck size={48} />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black text-white">Cadastro Concluído!</h3>
                <p className="text-xs text-gray-400">
                  Seus documentos e biometria facial foram validados com sucesso pelo nosso sistema de segurança.
                </p>
              </div>

              <div className="bg-[#1A1A24]/50 p-4 rounded-2xl border border-white/5 max-w-xs mx-auto text-left space-y-2">
                <p className="text-xs text-gray-400">Nome: <strong className="text-white">{name}</strong></p>
                <p className="text-xs text-gray-400">CPF: <strong className="text-white">{cpf}</strong></p>
                <p className="text-xs text-gray-400">Status da Conta: <strong className="text-[#00E676]">Ativa & Premium</strong></p>
              </div>

              <button
                onClick={handleFinishRegistration}
                className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all"
              >
                Acessar Minha Conta Premium
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;