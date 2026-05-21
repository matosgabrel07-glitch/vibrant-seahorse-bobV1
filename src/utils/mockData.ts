export interface Transaction {
  id: string;
  type: 'entrada' | 'saida';
  category: 'Alimentação' | 'Transporte' | 'Lazer' | 'Serviços' | 'Salário' | 'Investimento' | 'Outros';
  title: string;
  description?: string;
  amount: number;
  date: string; // ISO string
  status: 'concluido' | 'pendente' | 'cancelado';
}

export interface UserProfile {
  name: string;
  email: string;
  cpf: string;
  phone: string;
  avatar: string;
  twoFactor: boolean;
  notifyEmail: boolean;
  notifyPush: boolean;
  pixKeys: string[];
}

export interface BankState {
  user: UserProfile;
  balance: number;
  blockedBalance: number;
  creditLimit: number;
  creditUsed: number;
  investedBalance: number;
  transactions: Transaction[];
}

const INITIAL_STATE: BankState = {
  user: {
    name: 'João Silva',
    email: 'demo@novapay.com',
    cpf: '123.456.789-00',
    phone: '(11) 98765-4321',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    twoFactor: true,
    notifyEmail: true,
    notifyPush: true,
    pixKeys: ['123.456.789-00', 'demo@novapay.com']
  },
  balance: 0.00,
  blockedBalance: 0.00,
  creditLimit: 5000.00, // Limite de crédito disponível para uso
  creditUsed: 0.00,     // Começa com zero de limite utilizado
  investedBalance: 0.00, // Começa com zero investido
  transactions: []
};

const STORAGE_KEY = 'astropay_state_v2';

export const getBankState = (): BankState => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing stored state, resetting to initial', e);
    }
  }
  return INITIAL_STATE;
};

export const saveBankState = (state: BankState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });
};