"use client";

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  ArrowLeftRight, 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  User, 
  LogOut, 
  Bell, 
  Menu, 
  X, 
  Sparkles,
  ArrowDownLeft
} from 'lucide-react';
import { showSuccess } from '@/utils/toast';

export interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
}

interface MainLayoutProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onLogout: () => void;
  user: {
    name: string;
    avatar: string;
  };
  notifications: NotificationItem[];
  onClearNotifications: () => void;
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ 
  currentTab, 
  setCurrentTab, 
  onLogout, 
  user, 
  notifications,
  onClearNotifications,
  children 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Início', icon: LayoutDashboard },
    { id: 'extrato', label: 'Extrato', icon: Receipt },
    { id: 'transferir', label: 'Pix & Enviar', icon: ArrowLeftRight },
    { id: 'receber', label: 'Receber', icon: ArrowDownLeft },
    { id: 'cartoes', label: 'Cartões', icon: CreditCard },
    { id: 'pagamentos', label: 'Pagamentos', icon: DollarSign },
    { id: 'investimentos', label: 'Investimentos', icon: TrendingUp },
    { id: 'perfil', label: 'Minha Conta', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#020a08] text-white flex flex-col md:flex-row relative overflow-x-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F2C9]/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00B0FF]/5 blur-[150px] pointer-events-none"></div>

      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex flex-col bg-[#06120f]/80 backdrop-blur-xl border-r border-white/5 transition-all duration-500 ease-in-out z-30 ${
        isSidebarOpen ? 'w-72' : 'w-24'
      }`}>
        {/* Sidebar Header */}
        <div className="p-6 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-1.5 bg-white/5 rounded-2xl shrink-0 shadow-lg shadow-[#00F2C9]/5">
              <img src="/astropay-logo.png" alt="AstroPay Logo" className="w-9 h-9 object-contain rounded-xl" />
            </div>
            {isSidebarOpen && (
              <span className="font-black text-xl tracking-tight text-white">
                Astro<span className="text-[#00F2C9]">Pay</span>
              </span>
            )}
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-xl"
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-primary text-[#020a08] shadow-xl shadow-[#00F2C9]/15 scale-[1.02]' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={20} className="shrink-0" />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-bold text-rose-500 hover:bg-rose-500/10 transition-all duration-300"
          >
            <LogOut size={20} className="shrink-0" />
            {isSidebarOpen && <span>Sair da Conta</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 md:pb-0">
        {/* Header */}
        <header className="bg-[#06120f]/60 backdrop-blur-xl border-b border-white/5 py-4 px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3 md:hidden">
            <div className="p-1 bg-white/5 rounded-xl">
              <img src="/astropay-logo.png" alt="AstroPay Logo" className="w-7 h-7 object-contain rounded-lg" />
            </div>
            <span className="font-black text-lg tracking-tight text-white">
              Astro<span className="text-[#00F2C9]">Pay</span>
            </span>
          </div>

          <div className="hidden md:block text-left">
            <h2 className="text-sm font-bold text-gray-400">Olá, {user.name} 👋</h2>
            <p className="text-xs text-gray-500">Seja bem-vindo à sua conta global AstroPay.</p>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-4 ml-auto md:ml-0">
            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-3 bg-[#0c241f] hover:bg-[#12362e] rounded-2xl text-gray-300 hover:text-white transition-all relative border border-white/5"
              >
                <Bell size={18} />
                {notifications.length > 0 && (
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#00F2C9] rounded-full animate-pulse shadow-[0_0_8px_#00F2C9]"></span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-[#06120f] border border-white/10 rounded-3xl shadow-2xl p-5 z-50 text-left animate-fade-in">
                  <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/5">
                    <h4 className="font-bold text-sm text-white">Notificações</h4>
                    {notifications.length > 0 && (
                      <button 
                        onClick={() => {
                          onClearNotifications();
                          showSuccess('Notificações limpas com sucesso!');
                        }}
                        className="text-xs text-[#00F2C9] hover:underline font-bold"
                      >
                        Limpar tudo
                      </button>
                    )}
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar">
                    {notifications.length > 0 ? (
                      notifications.map((n) => (
                        <div key={n.id} className="p-3 hover:bg-white/5 rounded-2xl transition-colors border border-transparent hover:border-white/5">
                          <p className="text-xs font-bold text-white">{n.title}</p>
                          <p className="text-[11px] text-gray-400 mt-0.5">{n.desc}</p>
                          <span className="text-[9px] text-gray-500 mt-1.5 block">{n.time}</span>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center text-xs text-gray-500">
                        Nenhuma notificação recente.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Button */}
            <button 
              onClick={() => setCurrentTab('perfil')}
              className="flex items-center gap-3 p-1.5 bg-[#0c241f] hover:bg-[#12362e] rounded-2xl transition-all border border-white/5"
            >
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-9 h-9 rounded-xl object-cover border border-white/10"
              />
              <span className="hidden sm:block text-xs font-bold text-gray-300 pr-2">{user.name}</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto animate-fade-in">
            {children}
          </div>
        </main>
      </div>

      {/* Bottom Navigation - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#06120f]/90 backdrop-blur-xl border-t border-white/5 py-3 px-4 flex justify-around items-center z-30 shadow-2xl">
        {menuItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 ${
                isActive ? 'text-[#00F2C9] scale-110' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-bold tracking-tight">{item.label}</span>
            </button>
          );
        })}
        <button
          onClick={() => setCurrentTab('perfil')}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 ${
            currentTab === 'perfil' ? 'text-[#00F2C9] scale-110' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <User size={20} />
          <span className="text-[10px] font-bold tracking-tight">Perfil</span>
        </button>
      </nav>
    </div>
  );
};

export default MainLayout;