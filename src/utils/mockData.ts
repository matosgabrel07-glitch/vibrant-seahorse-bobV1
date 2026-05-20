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

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    type: 'entrada',
    category: 'Salário',
    title: 'NovaPay Tecnologia Ltda',
    description: 'Pagamento de salário mensal',
    amount: 6500.00,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: 'concluido'
  },
  {
    id: 'tx-2',
    type: 'saida',
    category: 'Alimentação',
    title: 'Pão de Açúcar Supermercado',
    description: 'Compras da semana',
    amount: 342.50,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    status: 'concluido'
  },
  {
    id: 'tx-3',
    type: 'saida',
    category: 'Transporte',
    title: 'Uber Trip',
    description: 'Corrida corporativa',
    amount: 38.90,
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-4',
    type: 'saida',
    category: 'Lazer',
    title: 'Netflix Entretenimento',
    description: 'Assinatura mensal Premium',
    amount: 55.90,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-5',
    type: 'entrada',
    category: 'Outros',
    title: 'Pix de Carlos Souza',
    description: 'Reembolso do jantar',
    amount: 120.00,
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-6',
    type: 'saida',
    category: 'Serviços',
    title: 'Sabesp S/A',
    description: 'Conta de água',
    amount: 89.40,
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-7',
    type: 'saida',
    category: 'Alimentação',
    title: 'iFood Delivery',
    description: 'Jantar de sexta-feira',
    amount: 112.00,
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-8',
    type: 'saida',
    category: 'Investimento',
    title: 'CDB Liquidez Diária 110% CDI',
    description: 'Aporte mensal automático',
    amount: 500.00,
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-9',
    type: 'saida',
    category: 'Transporte',
    title: 'Posto Ipiranga',
    description: 'Combustível',
    amount: 180.00,
    date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-10',
    type: 'entrada',
    category: 'Outros',
    title: 'Venda de Monitor Usado',
    description: 'Pix recebido via OLX',
    amount: 450.00,
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-11',
    type: 'saida',
    category: 'Alimentação',
    title: 'Starbucks Coffee',
    description: 'Café da tarde',
    amount: 24.50,
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-12',
    type: 'saida',
    category: 'Serviços',
    title: 'Enel Distribuição',
    description: 'Conta de luz',
    amount: 145.20,
    date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-13',
    type: 'saida',
    category: 'Lazer',
    title: 'Cinemark Shopping',
    description: 'Ingressos e pipoca',
    amount: 78.00,
    date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-14',
    type: 'entrada',
    category: 'Investimento',
    title: 'Rendimento CDB',
    description: 'Rendimento mensal líquido',
    amount: 42.80,
    date: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-15',
    type: 'saida',
    category: 'Alimentação',
    title: 'McDonalds Drive Thru',
    description: 'Lanche rápido',
    amount: 49.90,
    date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-16',
    type: 'saida',
    category: 'Serviços',
    title: 'Academia SmartFit',
    description: 'Mensalidade plano Black',
    amount: 129.90,
    date: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-17',
    type: 'entrada',
    category: 'Salário',
    title: 'NovaPay Tecnologia Ltda',
    description: 'Adiantamento quinzenal',
    amount: 2500.00,
    date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-18',
    type: 'saida',
    category: 'Alimentação',
    title: 'Restaurante Coco Bambu',
    description: 'Almoço de negócios',
    amount: 320.00,
    date: new Date(Date.now() - 32 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-19',
    type: 'saida',
    category: 'Transporte',
    title: 'Sem Parar Pedágios',
    description: 'Recarga automática',
    amount: 50.00,
    date: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-20',
    type: 'saida',
    category: 'Lazer',
    title: 'Spotify Music',
    description: 'Plano Familiar',
    amount: 34.90,
    date: new Date(Date.now() - 38 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-21',
    type: 'entrada',
    category: 'Outros',
    title: 'Pix de Mariana Silva',
    description: 'Presente de aniversário',
    amount: 200.00,
    date: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-22',
    type: 'saida',
    category: 'Serviços',
    title: 'Claro Celular',
    description: 'Plano Controle',
    amount: 69.90,
    date: new Date(Date.now() - 42 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-23',
    type: 'saida',
    category: 'Alimentação',
    title: 'iFood Delivery',
    description: 'Pizza de domingo',
    amount: 85.00,
    date: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-24',
    type: 'saida',
    category: 'Investimento',
    title: 'Tesouro Direto IPCA+',
    description: 'Aporte mensal',
    amount: 300.00,
    date: new Date(Date.now() - 48 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-25',
    type: 'saida',
    category: 'Transporte',
    title: 'Uber Trip',
    description: 'Corrida pessoal',
    amount: 22.40,
    date: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-26',
    type: 'entrada',
    category: 'Outros',
    title: 'Reembolso Seguro',
    description: 'Sinistro aprovado',
    amount: 850.00,
    date: new Date(Date.now() - 52 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-27',
    type: 'saida',
    category: 'Alimentação',
    title: 'Padaria Benjamin',
    description: 'Café da manhã',
    amount: 18.90,
    date: new Date(Date.now() - 55 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-28',
    type: 'saida',
    category: 'Serviços',
    title: 'Netflix Entretenimento',
    description: 'Assinatura mensal Premium',
    amount: 55.90,
    date: new Date(Date.now() - 58 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-29',
    type: 'saida',
    category: 'Lazer',
    title: 'Steam Games',
    description: 'Compra de jogo em promoção',
    amount: 149.90,
    date: new Date(Date.now() - 59 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  },
  {
    id: 'tx-30',
    type: 'entrada',
    category: 'Salário',
    title: 'NovaPay Tecnologia Ltda',
    description: 'Pagamento de salário mensal',
    amount: 6500.00,
    date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'concluido'
  }
];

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
  balance: 4872.50,
  blockedBalance: 150.00,
  creditLimit: 3000.00,
  creditUsed: 847.20,
  investedBalance: 12450.00,
  transactions: INITIAL_TRANSACTIONS
};

const STORAGE_KEY = 'novapay_state';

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