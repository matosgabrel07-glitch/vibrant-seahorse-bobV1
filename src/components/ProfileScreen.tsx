"use client";

import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  QrCode, 
  LogOut, 
  Camera, 
  Check, 
  Sparkles,
  Smartphone,
  Key,
  Plus,
  Trash2,
  TrendingUp,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { UserProfile, formatCurrency } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';

interface ProfileScreenProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onUpdateUser, onLogout }) => {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [twoFactor, setTwoFactor] = useState(user.twoFactor);
  const [notifyEmail, setNotifyEmail] = useState(user.notifyEmail);
  const [notifyPush, setNotifyPush] = useState(user.notifyPush);
  const [pixKeys, setPixKeys] = useState<string[]>(user.pixKeys);
  const [newPixKey, setNewPixKey] = useState('');
  const [showAddPixModal, setShowAddPixModal] = useState(false);

  // Simulated Authorized Devices
  const [devices, setDevices] = useState([
    { id: 1, name: 'iPhone 15 Pro (Este dispositivo)', location: 'São Paulo, BR', active: true },
    { id: 2, name: 'MacBook Pro 14"', location: 'São Paulo, BR', active: false }
  ]);

  // Simulated Account Limits - Set to 0 as requested since the account has never been moved
  const dailyTransferLimit = 5000;
  const [usedLimit, setUsedLimit] = useState(0);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name,
      phone,
      twoFactor,
      notifyEmail,
      notifyPush,
      pixKeys
    });
    showSuccess('Perfil e preferências atualizados com sucesso! 💾');
  };

  const handleAvatarChange = () => {
    const newAvatar = prompt('Insira a URL da nova imagem de perfil:', user.avatar);
    if (newAvatar) {
      onUpdateUser({
        ...user,
        avatar: newAvatar
      });
      showSuccess('Foto de perfil updated!');
    }
  };

  const handleAddPixKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPixKey.trim()) {
      showError('Por favor, insira uma chave Pix válida.');
      return;
    }
    if (pixKeys.includes(newPixKey.trim())) {
      showError('Esta chave Pix já está cadastrada.');
      return;
    }
    const updatedKeys = [...pixKeys, newPixKey.trim()];
    setPixKeys(updatedKeys);
    setNewPixKey('');
    setShowAddPixModal(false);
    showSuccess('Nova chave Pix cadastrada com sucesso! ⚡');
  };

  const handleRemovePixKey = (keyToRemove: string) => {
    if (pixKeys.length <= 1) {
      showError('Você precisa manter pelo menos uma chave Pix ativa.');
      return;
    }
    const updatedKeys = pixKeys.filter(k => k !== keyToRemove);
    setPixKeys(updatedKeys);
    showSuccess('Chave Pix removida com sucesso.');
  };

  const handleRemoveDevice = (id: number) => {
    setDevices(devices.filter(d => d.id !== id));
    showSuccess('Dispositivo desconectado com sucesso.');
  };

  return (
    <div className="space-y-6 text-left max-w-3xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Minha Conta</h2>
        <p className="text-xs text-gray-400">Gerencie seus dados pessoais, segurança, limites e chaves Pix.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F2C9]/5 rounded-full blur-[40px] pointer-events-none"></div>
        
        <div className="relative group">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-24 h-24 rounded-3xl object-cover border-2 border-[#00F2C9]"
          />
          <button 
            onClick={handleAvatarChange}
            className="absolute bottom-1 right-1 p-2 bg-[#00F2C9] text-[#0A0A0F] rounded-xl hover:scale-110 transition-all shadow-lg"
          >
            <Camera size={14} />
          </button>
        </div>

        <div className="text-center sm:text-left space-y-1">
          <h3 className="text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-2">
            {user.name}
            <span className="text-[10px] font-bold px-2.5 py-1 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full">
              Conta Global
            </span>
          </h3>
          <p className="text-xs text-gray-400">{user.email}</p>
          <p className="text-xs text-gray-500">CPF: {user.cpf}</p>
        </div>
      </div>

      {/* Account Limits Progress Card */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp size={14} className="text-[#00F2C9]" />
            Limites de Transação Diária
          </h4>
          <span className="text-xs font-bold text-gray-400">
            {formatCurrency(usedLimit)} de {formatCurrency(dailyTransferLimit)} utilizado
          </span>
        </div>
        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-primary h-full transition-all duration-500" 
            style={{ width: `${(usedLimit / dailyTransferLimit) * 100}%` }}
          />
        </div>
        <p className="text-[10px] text-gray-500">Seu limite diário é renovado todos os dias às 00:00.</p>
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Personal Data */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <User size={14} className="text-[#00F2C9]" />
            Dados Pessoais
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400">Nome Completo</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00F2C9] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400">Telefone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00F2C9] transition-all"
              />
            </div>
          </div>
        </div>

        {/* Security & Notifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Security */}
          <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Shield size={14} className="text-[#00B0FF]" />
              Segurança
            </h4>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-xs font-bold text-white">Autenticação de 2 Fatores</p>
                <p className="text-[10px] text-gray-500">Mais segurança no login</p>
              </div>
              <button
                type="button"
                onClick={() => setTwoFactor(!twoFactor)}
                className={`w-10 h-6 rounded-full transition-colors relative ${
                  twoFactor ? 'bg-[#00F2C9]' : 'bg-gray-700'
                }`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-[#0A0A0F] rounded-full transition-transform ${
                  twoFactor ? 'translate-x-4' : ''
                }`}></span>
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Bell size={14} className="text-purple-400" />
              Notificações
            </h4>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-xs font-bold text-white">Notificações por E-mail</p>
                <p className="text-[10px] text-gray-500">Relatórios e alertas</p>
              </div>
              <button
                type="button"
                onClick={() => setNotifyEmail(!notifyEmail)}
                className={`w-10 h-6 rounded-full transition-colors relative ${
                  notifyEmail ? 'bg-[#00F2C9]' : 'bg-gray-700'
                }`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-[#0A0A0F] rounded-full transition-transform ${
                  notifyEmail ? 'translate-x-4' : ''
                }`}></span>
              </button>
            </div>
          </div>
        </div>

        {/* Pix Keys Management */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <QrCode size={14} className="text-amber-400" />
              Minhas Chaves Pix
            </h4>
            <button
              type="button"
              onClick={() => setShowAddPixModal(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-[#00F2C9]/10 hover:bg-[#00F2C9]/20 border border-[#00F2C9]/20 rounded-xl text-[11px] font-bold text-[#00F2C9] transition-all"
            >
              <Plus size={12} />
              Cadastrar Chave
            </button>
          </div>

          <div className="space-y-2">
            {pixKeys.map((key, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-[#1A1A24]/50 border border-white/5 rounded-2xl">
                <span className="text-xs font-mono text-white">{key}</span>
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-bold px-2 py-0.5 bg-[#00F2C9]/10 text-[#00F2C9] rounded-full">
                    Ativa
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemovePixKey(key)}
                    className="p-1 text-gray-500 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Authorized Devices */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <Smartphone size={14} className="text-emerald-400" />
            Dispositivos Autorizados
          </h4>

          <div className="space-y-3">
            {devices.map((device) => (
              <div key={device.id} className="flex justify-between items-center p-3 bg-[#1A1A24]/50 border border-white/5 rounded-2xl">
                <div className="flex items-center gap-3">
                  <Smartphone size={18} className={device.active ? 'text-[#00F2C9]' : 'text-gray-500'} />
                  <div>
                    <p className="text-xs font-bold text-white">{device.name}</p>
                    <p className="text-[9px] text-gray-500">{device.location}</p>
                  </div>
                </div>
                {!device.active && (
                  <button
                    type="button"
                    onClick={() => handleRemoveDevice(device.id)}
                    className="text-[10px] font-bold text-rose-400 hover:underline"
                  >
                    Desconectar
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
        >
          Salvar Alterações
          <Check size={16} />
        </button>
      </form>

      {/* Add Pix Key Modal */}
      {showAddPixModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#13131A] border border-white/10 rounded-3xl max-w-md w-full p-6 relative overflow-hidden">
            <div className="text-center pb-6 border-b border-white/5">
              <div className="inline-flex p-3 bg-[#00F2C9]/10 text-[#00F2C9] rounded-2xl mb-3">
                <QrCode size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Cadastrar Chave Pix</h3>
              <p className="text-xs text-gray-500">Insira uma nova chave para receber transferências instantâneas.</p>
            </div>

            <form onSubmit={handleAddPixKey} className="py-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Chave Pix (E-mail, CPF ou Celular)</label>
                <input
                  type="text"
                  value={newPixKey}
                  onChange={(e) => setNewPixKey(e.target.value)}
                  placeholder="Ex: chave@email.com"
                  className="w-full px-4 py-3 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-[#00F2C9] transition-all"
                  required
                />
              </div>

              <div className="pt-4 border-t border-white/5 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all"
                >
                  Confirmar Cadastro
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddPixModal(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileScreen;