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
  Flame
} from 'lucide-react';
import { UserProfile } from '@/utils/mockData';
import { showSuccess } from '@/utils/toast';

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

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name,
      phone,
      twoFactor,
      notifyEmail,
      notifyPush
    });
    showSuccess('Perfil atualizado com sucesso! 💾');
  };

  const handleAvatarChange = () => {
    const newAvatar = prompt('Insira a URL da nova imagem de perfil:', user.avatar);
    if (newAvatar) {
      onUpdateUser({
        ...user,
        avatar: newAvatar
      });
      showSuccess('Foto de perfil atualizada!');
    }
  };

  return (
    <div className="space-y-6 text-left max-w-2xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white">Minha Conta</h2>
        <p className="text-xs text-gray-400">Gerencie seus dados pessoais, segurança e preferências.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative group">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-24 h-24 rounded-3xl object-cover border-2 border-[#00E676]"
          />
          <button 
            onClick={handleAvatarChange}
            className="absolute bottom-1 right-1 p-2 bg-[#00E676] text-[#0A0A0F] rounded-xl hover:scale-110 transition-all shadow-lg"
          >
            <Camera size={14} />
          </button>
        </div>

        <div className="text-center sm:text-left space-y-1">
          <h3 className="text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-2">
            {user.name}
            <span className="text-[10px] font-bold px-2 py-0.5 bg-[#00E676]/10 text-[#00E676] rounded-full">
              Premium
            </span>
          </h3>
          <p className="text-xs text-gray-400">{user.email}</p>
          <p className="text-xs text-gray-500">CPF: {user.cpf}</p>
        </div>
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Personal Data */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <User size={14} className="text-[#00E676]" />
            Dados Pessoais
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400">Nome Completo</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00E676] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400">Telefone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00E676] transition-all"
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
                  twoFactor ? 'bg-[#00E676]' : 'bg-gray-700'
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
                  notifyEmail ? 'bg-[#00E676]' : 'bg-gray-700'
                }`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-[#0A0A0F] rounded-full transition-transform ${
                  notifyEmail ? 'translate-x-4' : ''
                }`}></span>
              </button>
            </div>
          </div>
        </div>

        {/* Pix Keys */}
        <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <QrCode size={14} className="text-amber-400" />
            Minhas Chaves Pix
          </h4>

          <div className="space-y-2">
            {user.pixKeys.map((key, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-[#1A1A24]/50 border border-white/5 rounded-2xl">
                <span className="text-xs font-mono text-white">{key}</span>
                <span className="text-[9px] font-bold px-2 py-0.5 bg-[#00E676]/10 text-[#00E676] rounded-full">
                  Ativa
                </span>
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
    </div>
  );
};

export default ProfileScreen;