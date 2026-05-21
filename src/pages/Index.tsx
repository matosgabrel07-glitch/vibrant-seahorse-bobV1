"use client";

import React, { useState, useEffect } from 'react';
import LoginScreen from '@/components/LoginScreen';
import RegisterScreen from '@/components/RegisterScreen';
import PinSetupScreen from '@/components/PinSetupScreen';
import MainLayout, { NotificationItem } from '@/components/MainLayout';
import DashboardScreen from '@/components/DashboardScreen';
import StatementScreen from '@/components/StatementScreen';
import TransferScreen from '@/components/TransferScreen';
import CardsScreen from '@/components/CardsScreen';
import PaymentsScreen from '@/components/PaymentsScreen';
import InvestmentsScreen from '@/components/InvestmentsScreen';
import ProfileScreen from '@/components/ProfileScreen';
import PaymentLinkScreen from '@/components/PaymentLinkScreen';
import ReceiveScreen from '@/components/ReceiveScreen';
import { getBankState, saveBankState, BankState, UserProfile, formatCurrency } from '@/utils/mockData';

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [needsPinSetup, setNeedsPinSetup] = useState(false);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [state, setState] = useState<BankState | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  // Load state on mount
  useEffect(() => {
    const loadedState = getBankState();
    setState(loadedState);
  }, []);

  // Save state whenever it changes
  useEffect(() => {
    if (state) {
      saveBankState(state);
    }
  }, [state]);

  if (!state) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#00E676] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setNeedsPinSetup(true); // Trigger PIN setup right after login
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setNeedsPinSetup(false);
    setCurrentTab('dashboard');
    setNotifications([]); // Clear session notifications on logout
  };

  const handleRegisterSuccess = (newUser: UserProfile, password?: string) => {
    setState(prev => {
      if (!prev) return null;
      return {
        ...prev,
        user: newUser,
        balance: 0.00, // Start with zero balance
        transactions: [] // Start with fresh transactions
      };
    });
    setIsRegistering(false);
    setIsLoggedIn(true);
    setNeedsPinSetup(true); // Trigger PIN setup right after registration
  };

  const handlePinCreated = (pin: string) => {
    setNeedsPinSetup(false); // PIN setup complete, proceed to dashboard
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setState(prev => {
      if (!prev) return null;
      return {
        ...prev,
        user: updatedUser
      };
    });
  };

  const handleTransferSuccess = (amount: number, title: string, description: string) => {
    setState(prev => {
      if (!prev) return null;
      const newTx = {
        id: `tx-${Date.now()}`,
        type: 'saida' as const,
        category: 'Outros' as const,
        title,
        description,
        amount,
        date: new Date().toISOString(),
        status: 'concluido' as const
      };
      return {
        ...prev,
        balance: prev.balance - amount,
        transactions: [newTx, ...prev.transactions]
      };
    });

    // Add dynamic notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Pix Enviado',
        desc: `Transferência de ${formatCurrency(amount)} realizada com sucesso.`,
        time: 'Agora'
      },
      ...prev
    ]);
  };

  const handlePaymentSuccess = (amount: number, title: string) => {
    setState(prev => {
      if (!prev) return null;
      const newTx = {
        id: `tx-${Date.now()}`,
        type: 'saida' as const,
        category: 'Serviços' as const,
        title,
        amount,
        date: new Date().toISOString(),
        status: 'concluido' as const
      };
      return {
        ...prev,
        balance: prev.balance - amount,
        transactions: [newTx, ...prev.transactions]
      };
    });

    // Add dynamic notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Pagamento Realizado',
        desc: `Pagamento de ${formatCurrency(amount)} para "${title}" concluído.`,
        time: 'Agora'
      },
      ...prev
    ]);
  };

  const handleInvestSuccess = (amount: number) => {
    setState(prev => {
      if (!prev) return null;
      const newTx = {
        id: `tx-${Date.now()}`,
        type: 'saida' as const,
        category: 'Investimento' as const,
        title: 'Aporte em Investimento',
        amount,
        date: new Date().toISOString(),
        status: 'concluido' as const
      };
      return {
        ...prev,
        balance: prev.balance - amount,
        investedBalance: prev.investedBalance + amount,
        transactions: [newTx, ...prev.transactions]
      };
    });

    // Add dynamic notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Investimento Realizado',
        desc: `Aporte de ${formatCurrency(amount)} efetuado com sucesso.`,
        time: 'Agora'
      },
      ...prev
    ]);
  };

  const handleRedeemSuccess = (amount: number) => {
    setState(prev => {
      if (!prev) return null;
      const newTx = {
        id: `tx-${Date.now()}`,
        type: 'entrada' as const,
        category: 'Investimento' as const,
        title: 'Resgate de Investimento',
        amount,
        date: new Date().toISOString(),
        status: 'concluido' as const
      };
      return {
        ...prev,
        balance: prev.balance + amount,
        investedBalance: prev.investedBalance - amount,
        transactions: [newTx, ...prev.transactions]
      };
    });

    // Add dynamic notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Resgate Concluído',
        desc: `Resgate de ${formatCurrency(amount)} creditado em sua conta corrente.`,
        time: 'Agora'
      },
      ...prev
    ]);
  };

  const handleReceiveSuccess = (amount: number, title: string, category: 'Salário' | 'Outros') => {
    setState(prev => {
      if (!prev) return null;
      const newTx = {
        id: `tx-${Date.now()}`,
        type: 'entrada' as const,
        category,
        title,
        amount,
        date: new Date().toISOString(),
        status: 'concluido' as const
      };
      return {
        ...prev,
        balance: prev.balance + amount,
        transactions: [newTx, ...prev.transactions]
      };
    });

    // Add dynamic notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Pix Recebido',
        desc: `Você recebeu um Pix de ${formatCurrency(amount)}.`,
        time: 'Agora'
      },
      ...prev
    ]);
  };

  const handleQuickAction = (action: string) => {
    if (action === 'depositar' || action === 'cobrar') {
      setCurrentTab('receber');
    } else if (action === 'link-pagamento') {
      setCurrentTab('link-pagamento');
    } else {
      setCurrentTab(action);
    }
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  if (!isLoggedIn) {
    if (isRegistering) {
      return (
        <RegisterScreen 
          onRegisterSuccess={handleRegisterSuccess} 
          onBackToLogin={() => setIsRegistering(false)} 
        />
      );
    }
    return (
      <LoginScreen 
        onLoginSuccess={handleLoginSuccess} 
        onGoToRegister={() => setIsRegistering(true)} 
      />
    );
  }

  if (needsPinSetup) {
    return (
      <PinSetupScreen onPinCreated={handlePinCreated} />
    );
  }

  return (
    <MainLayout
      currentTab={currentTab}
      setCurrentTab={setCurrentTab}
      onLogout={handleLogout}
      user={state.user}
      notifications={notifications}
      onClearNotifications={handleClearNotifications}
    >
      {currentTab === 'dashboard' && (
        <DashboardScreen
          user={state.user}
          balance={state.balance}
          blockedBalance={state.blockedBalance}
          transactions={state.transactions}
          setCurrentTab={setCurrentTab}
          onQuickAction={handleQuickAction}
        />
      )}

      {currentTab === 'extrato' && (
        <StatementScreen transactions={state.transactions} />
      )}

      {currentTab === 'transferir' && (
        <TransferScreen
          balance={state.balance}
          onTransferSuccess={handleTransferSuccess}
        />
      )}

      {currentTab === 'cartoes' && (
        <CardsScreen
          creditLimit={state.creditLimit}
          creditUsed={state.creditUsed}
        />
      )}

      {currentTab === 'pagamentos' && (
        <PaymentsScreen
          balance={state.balance}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {currentTab === 'investimentos' && (
        <InvestmentsScreen
          balance={state.balance}
          investedBalance={state.investedBalance}
          onInvestSuccess={handleInvestSuccess}
          onRedeemSuccess={handleRedeemSuccess}
        />
      )}

      {currentTab === 'perfil' && (
        <ProfileScreen
          user={state.user}
          onUpdateUser={handleUpdateUser}
          onLogout={handleLogout}
        />
      )}

      {currentTab === 'link-pagamento' && (
        <PaymentLinkScreen 
          onBack={() => setCurrentTab('dashboard')}
        />
      )}

      {currentTab === 'receber' && (
        <ReceiveScreen 
          onReceiveSuccess={handleReceiveSuccess}
          onBack={() => setCurrentTab('dashboard')}
        />
      )}
    </MainLayout>
  );
};

export default Index;