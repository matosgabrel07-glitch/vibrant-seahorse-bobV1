"use client";

import React, { useState, useRef } from 'react';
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
  ShieldCheck,
  ScanFace,
  Lock,
  Check,
  Lightbulb,
  ShieldAlert,
  Sun,
  EyeOff,
  Smile
} from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { UserProfile } from '@/utils/mockData';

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
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Step 2: RG Upload (Real Base64 strings)
  const [rgFront, setRgFront] = useState<string | null>(null);
  const [rgBack, setRgBack] = useState<string | null>(null);

  // Step 3: Facial Confirmation
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [selfie, setSelfie] = useState<string | null>(null);

  // Refs for hidden file inputs
  const rgFrontInputRef = useRef<HTMLInputElement>(null);
  const rgBackInputRef = useRef<HTMLInputElement>(null);
  const selfieInputRef = useRef<HTMLInputElement>(null);

  // Auto-capitalize name helper
  const handleNameChange = (val: string) => {
    const words = val.split(' ');
    const capitalized = words
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    setName(capitalized);
  };

  // Robust CPF formatter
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
    setCpf(formatted);
  };

  // Robust Phone formatter
  const handlePhoneChange = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 11);
    let formatted = '';
    if (clean.length > 0) {
      formatted += `(${clean.slice(0, 2)}`;
    }
    if (clean.length > 2) {
      formatted += `) ${clean.slice(2, 7)}`;
    }
    if (clean.length > 7) {
      formatted += `-${clean.slice(7, 11)}`;
    }
    setPhone(formatted || clean);
  };

  // Real-time validation helpers
  const isNameValid = name.trim().split(' ').length >= 2 && name.trim().split(' ')[1].length >= 2;
  const isEmailValid = email.includes('@') && email.split('@')[1]?.includes('.') && email.split('@')[1]?.split('.')[1]?.length >= 2;
  const isCpfValid = cpf.length === 14;
  const isPhoneValid = phone.length >= 14;

  // Password strength calculator
  const getPasswordStrength = () => {
    if (!password) return { label: '', color: 'bg-gray-700', width: 'w-0', textColor: 'text-gray-500' };
    if (password.length < 6) return { label: 'Fraca', color: 'bg-rose-500', width: 'w-1/3', textColor: 'text-rose-400' };
    
    const hasNumbers = /\D/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    if (password.length >= 8 && hasNumbers && hasSpecial) {
      return { label: 'Forte', color: 'bg-[#00F2C9]', width: 'w-full', textColor: 'text-[#00F2C9]' };
    }
    return { label: 'Média', color: 'bg-amber-500', width: 'w-2/3', textColor: 'text-amber-400' };
  };

  const strength = getPasswordStrength();

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !cpf || !phone || !password) {
      showError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    if (!isNameValid) {
      showError('Por favor, insira seu nome e sobrenome.');
      return;
    }
    if (!isEmailValid) {
      showError('Por favor, insira um e-mail válido.');
      return;
    }
    if (!isCpfValid) {
      showError('Por favor, insira um CPF válido.');
      return;
    }
    if (!isPhoneValid) {
      showError('Por favor, insira um número de celular válido.');
      return;
    }
    if (password.length < 6) {
      showError('A senha deve conter pelo menos 6 caracteres.');
      return;
    }
    if (!acceptedTerms) {
      showError('Você precisa aceitar os Termos de Uso e Política de Privacidade.');
      return;
    }
    setStep(2);
  };

  // Handle real file selection and convert to Base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, side: 'front' | 'back' | 'selfie') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      if (side === 'front') {
        setRgFront(base64String);
        showSuccess('Frente do documento carregada com sucesso.');
      } else if (side === 'back') {
        setRgBack(base64String);
        showSuccess('Verso do documento carregado com sucesso.');
      } else if (side === 'selfie') {
        setSelfie(base64String);
        setScanComplete(true);
        showSuccess('Biometria facial capturada com sucesso.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleStep2Submit = () => {
    if (!rgFront || !rgBack) {
      showError('Por favor, envie as fotos da frente e do verso do seu documento.');
      return;
    }
    setStep(3);
  };

  const startFacialScan = () => {
    if (selfieInputRef.current) {
      selfieInputRef.current.click();
    }
  };

  const handleStep3Submit = () => {
    if (!scanComplete) {
      showError('Por favor, realize a confirmação facial antes de prosseguir.');
      return;
    }
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setStep(4);
      showSuccess('Validação biométrica concluída com sucesso.');
    }, 2500);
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
    <div className="min-h-screen flex items-center justify-center bg-[#05120F] px-4 py-12 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F2C9]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00B0FF]/10 blur-[120px] pointer-events-none"></div>

      {/* Hidden File Inputs */}
      <input 
        type="file" 
        ref={rgFrontInputRef} 
        onChange={(e) => handleFileChange(e, 'front')} 
        accept="image/*" 
        className="hidden" 
      />
      <input 
        type="file" 
        ref={rgBackInputRef} 
        onChange={(e) => handleFileChange(e, 'back')} 
        accept="image/*" 
        className="hidden" 
      />
      <input 
        type="file" 
        ref={selfieInputRef} 
        onChange={(e) => handleFileChange(e, 'selfie')} 
        accept="image/*" 
        capture="user" 
        className="hidden" 
      />

      <div className="w-full max-w-xl z-10">
        {/* Logo & Header */}
        <div className="text-center mb-6 flex flex-col items-center">
          <div className="inline-flex items-center justify-center p-1 bg-white/5 rounded-2xl shadow-lg shadow-[#00F2C9]/10 mb-3">
            <img src="/astropay-logo.png" alt="AstroPay Logo" className="w-14 h-14 object-contain rounded-xl" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Astro<span className="text-[#00F2C9]">Pay</span>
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
                  ? 'bg-gradient-primary text-[#05120F] scale-110 shadow-lg shadow-[#00F2C9]/20' 
                  : step > s 
                    ? 'bg-[#00F2C9]/20 text-[#00F2C9] border border-[#00F2C9]/30' 
                    : 'bg-[#0E1E1B] text-gray-500 border border-white/5'
              }`}>
                {step > s ? '✓' : s}
              </div>
              {s < 4 && (
                <div className={`h-[2px] w-12 sm:w-16 mx-2 transition-all ${
                  step > s ? 'bg-[#00F2C9]' : 'bg-white/5'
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
                  <User size={18} className="text-[#00F2C9]" />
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
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full pl-11 pr-10 py-2.5 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                      required
                    />
                    {isNameValid && (
                      <span className="absolute right-4 top-3 text-[#00F2C9]">
                        <Check size={16} />
                      </span>
                    )}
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
                      className="w-full pl-11 pr-10 py-2.5 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                      required
                    />
                    {isEmailValid && (
                      <span className="absolute right-4 top-3 text-[#00F2C9]">
                        <Check size={16} />
                      </span>
                    )}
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
                        className="w-full pl-11 pr-10 py-2.5 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                        required
                      />
                      {isCpfValid && (
                        <span className="absolute right-4 top-3 text-[#00F2C9]">
                          <Check size={16} />
                        </span>
                      )}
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
                        className="w-full pl-11 pr-10 py-2.5 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                        required
                      />
                      {isPhoneValid && (
                        <span className="absolute right-4 top-3 text-[#00F2C9]">
                          <Check size={16} />
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Password with Strength Meter */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Senha de Acesso</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500">
                      <Lock size={16} />
                    </span>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Crie uma senha forte"
                      className="w-full pl-11 pr-4 py-2.5 bg-[#0E1E1B] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                      required
                    />
                  </div>
                  
                  {/* Password Strength Indicator */}
                  {password && (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-gray-500">Força da senha:</span>
                        <span className={`font-bold ${strength.textColor}`}>{strength.label}</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300`}></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Terms and Conditions Checkbox */}
              <div className="flex items-start gap-2.5 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="rounded border-white/10 bg-[#0E1E1B] text-[#00F2C9] focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer mt-0.5"
                />
                <label htmlFor="terms" className="text-[11px] text-gray-400 leading-relaxed cursor-pointer select-none">
                  Ao continuar, declaro que li e aceito os <span className="text-[#00F2C9] hover:underline">Termos de Uso</span> e a <span className="text-[#00F2C9] hover:underline">Política de Privacidade</span> do AstroPay.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-4"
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
                Para garantir a segurança da sua conta, envie uma foto nítida ou arquivo da frente e do verso do seu documento de identidade (RG ou CNH).
              </p>

              {/* Capture Tips Panel */}
              <div className="bg-[#0E1E1B] border border-[#00F2C9]/10 rounded-2xl p-4 space-y-2.5">
                <h4 className="text-xs font-bold text-[#00F2C9] flex items-center gap-1.5">
                  <Lightbulb size={14} />
                  Dicas para uma boa captura:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-400">
                  <li className="flex items-center gap-1.5">
                    <span className="text-[#00F2C9]">✓</span> Evite reflexos e sombras na foto
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-[#00F2C9]">✓</span> Use um fundo de cor neutra
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-[#00F2C9]">✓</span> Mantenha o documento inteiro visível
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-[#00F2C9]">✓</span> Certifique-se de que os dados estão legíveis
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* RG Front */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400">Frente do Documento</label>
                  <div 
                    onClick={() => rgFrontInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all min-h-[160px] ${
                      rgFront ? 'border-[#00E676]/50 bg-[#00E676]/5' : 'border-white/10 hover:border-[#00F2C9]/50 bg-[#0E1E1B]'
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
                        <span className="text-[9px] text-gray-500">Formatos: JPG, PNG. Máx: 10MB</span>
                      </>
                    )}
                  </div>
                </div>

                {/* RG Back */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400">Verso do Documento</label>
                  <div 
                    onClick={() => rgBackInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all min-h-[160px] ${
                      rgBack ? 'border-[#00E676]/50 bg-[#00E676]/5' : 'border-white/10 hover:border-[#00F2C9]/50 bg-[#0E1E1B]'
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
                        <span className="text-[9px] text-gray-500">Formatos: JPG, PNG. Máx: 10MB</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 py-2 border-t border-white/5 text-[10px] text-gray-500">
                <ShieldAlert size={12} className="text-[#00F2C9]" />
                <span>Seus dados estão criptografados e protegidos de acordo com a LGPD.</span>
              </div>

              <button
                onClick={handleStep2Submit}
                className="w-full py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-4"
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
                Tire uma selfie ou envie uma foto nítida do seu rosto para realizar a validação biométrica de segurança.
              </p>

              {/* Biometric Requirements Panel */}
              <div className="bg-[#0E1E1B] border border-purple-500/10 rounded-2xl p-4 space-y-2.5">
                <h4 className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                  <ShieldCheck size={14} />
                  Requisitos para validação biométrica:
                </h4>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-[#05120F] p-2.5 rounded-xl border border-white/5 flex flex-col items-center gap-1">
                    <Sun size={14} className="text-amber-400" />
                    <span className="text-[9px] text-gray-400 font-bold">Boa Luz</span>
                  </div>
                  <div className="bg-[#05120F] p-2.5 rounded-xl border border-white/5 flex flex-col items-center gap-1">
                    <EyeOff size={14} className="text-purple-400" />
                    <span className="text-[9px] text-gray-400 font-bold">Sem Óculos</span>
                  </div>
                  <div className="bg-[#05120F] p-2.5 rounded-xl border border-white/5 flex flex-col items-center gap-1">
                    <Smile size={14} className="text-[#00F2C9]" />
                    <span className="text-[9px] text-gray-400 font-bold">Rosto Visível</span>
                  </div>
                </div>
              </div>

              {/* Simulated Camera Scanner with Face Silhouette Guide */}
              <div className="relative w-full max-w-[280px] h-[280px] mx-auto rounded-full border-4 border-white/10 overflow-hidden bg-[#05120F] flex items-center justify-center">
                {/* Biometric Scanning Laser Line */}
                {isScanning && (
                  <div className="absolute inset-x-0 h-1 bg-[#00F2C9] shadow-[0_0_15px_#00F2C9] animate-pulse top-0 z-20" style={{
                    animation: 'scan 2s infinite ease-in-out'
                  }}></div>
                )}

                {/* High-tech Face Silhouette Guide Overlay */}
                {!selfie && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none z-10">
                    <svg className="w-48 h-48 text-[#00F2C9]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3">
                      {/* Oval Face Outline */}
                      <ellipse cx="50" cy="45" rx="25" ry="35" />
                      {/* Eye alignment line */}
                      <line x1="25" y1="40" x2="75" y2="40" />
                      {/* Center alignment crosshair */}
                      <path d="M 50 10 L 50 80 M 15 45 L 85 45" strokeWidth="0.5" opacity="0.5" />
                    </svg>
                  </div>
                )}

                {selfie ? (
                  <img src={selfie} alt="Selfie" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center space-y-3 z-10 p-4">
                    <Camera size={40} className="text-gray-500 mx-auto" />
                    <p className="text-xs text-gray-400">Clique no botão abaixo para selecionar ou tirar sua foto.</p>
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
                  {scanComplete ? 'Alterar Foto' : 'Selecionar Foto'}
                </button>
                
                <button
                  onClick={handleStep3Submit}
                  disabled={!scanComplete || isScanning}
                  className="flex-1 py-3 bg-gradient-primary text-[#05120F] font-bold rounded-xl text-xs hover:scale-[1.01] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  {isScanning ? 'Analisando...' : 'Confirmar Rosto'}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success & Finish */}
          {step === 4 && (
            <div className="text-center space-y-6 py-4">
              <div className="inline-flex p-4 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full animate-bounce">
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
                <p className="text-xs text-gray-400">Status da Conta: <strong className="text-[#00F2C9]">Ativa & Premium</strong></p>
              </div>

              <button
                onClick={handleFinishRegistration}
                className="w-full py-3.5 bg-gradient-primary text-[#05120F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all"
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