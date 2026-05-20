"use client";

import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Calendar, 
  Download, 
  X, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileText
} from 'lucide-react';
import { Transaction, formatCurrency, formatDate, formatTime } from '@/utils/mockData';
import { showSuccess } from '@/utils/toast';

interface StatementScreenProps {
  transactions: Transaction[];
}

const StatementScreen: React.FC<StatementScreenProps> = ({ transactions }) => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'todos' | 'entrada' | 'saida'>('todos');
  const [categoryFilter, setCategoryFilter] = useState<string>('todos');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const categories = ['todos', 'Alimentação', 'Transporte', 'Lazer', 'Serviços', 'Salário', 'Investimento', 'Outros'];

  // Filter logic
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.title.toLowerCase().includes(search.toLowerCase()) || 
                          (tx.description && tx.description.toLowerCase().includes(search.toLowerCase()));
    const matchesType = typeFilter === 'todos' || tx.type === typeFilter;
    const matchesCategory = categoryFilter === 'todos' || tx.category === categoryFilter;
    return matchesSearch && matchesType && matchesCategory;
  });

  // Paginated items
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const categoryColors: Record<string, string> = {
    Alimentação: 'bg-amber-500/10 text-amber-400',
    Transporte: 'bg-blue-500/10 text-blue-400',
    Lazer: 'bg-purple-500/10 text-purple-400',
    Serviços: 'bg-pink-500/10 text-pink-400',
    Salário: 'bg-emerald-500/10 text-emerald-400',
    Investimento: 'bg-cyan-500/10 text-cyan-400',
    Outros: 'bg-gray-500/10 text-gray-400',
  };

  const handleDownloadReceipt = () => {
    showSuccess('Comprovante gerado e baixado com sucesso! 📄');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">Extrato Detalhado</h2>
          <p className="text-xs text-gray-400">Acompanhe e filtre todas as suas movimentações financeiras.</p>
        </div>
        <button 
          onClick={() => showSuccess('Relatório completo exportado para PDF!')}
          className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-bold text-white transition-all self-start sm:self-auto"
        >
          <Download size={14} />
          Exportar PDF
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <span className="absolute left-3.5 top-3 text-gray-500">
              <Search size={16} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Buscar por nome ou descrição..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00E676] transition-all"
            />
          </div>

          {/* Type Filter */}
          <div className="flex bg-[#1A1A24] p-1 rounded-xl border border-white/5">
            <button
              onClick={() => { setTypeFilter('todos'); setCurrentPage(1); }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                typeFilter === 'todos' ? 'bg-[#00E676] text-[#0A0A0F]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => { setTypeFilter('entrada'); setCurrentPage(1); }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                typeFilter === 'entrada' ? 'bg-[#00E676] text-[#0A0A0F]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Entradas
            </button>
            <button
              onClick={() => { setTypeFilter('saida'); setCurrentPage(1); }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                typeFilter === 'saida' ? 'bg-[#00E676] text-[#0A0A0F]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Saídas
            </button>
          </div>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
            className="w-full px-4 py-2.5 bg-[#1A1A24] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-[#00E676] transition-all"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'todos' ? 'Todas as Categorias' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-[#13131A] border border-white/5 rounded-3xl overflow-hidden">
        <div className="divide-y divide-white/5">
          {paginatedTransactions.length > 0 ? (
            paginatedTransactions.map((tx) => (
              <div 
                key={tx.id} 
                onClick={() => setSelectedTx(tx)}
                className="flex items-center justify-between p-4 hover:bg-white/5 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className={`p-3 rounded-2xl text-xs font-bold ${categoryColors[tx.category] || 'bg-gray-500/10 text-gray-400'}`}>
                    {tx.category[0]}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{tx.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-gray-500">{formatDate(tx.date)}</span>
                      <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                      <span className="text-[10px] text-gray-500">{tx.category}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`text-sm font-bold ${tx.type === 'entrada' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {tx.type === 'entrada' ? '+' : '-'} {formatCurrency(tx.amount)}
                  </p>
                  <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                    tx.status === 'concluido' ? 'bg-emerald-500/10 text-emerald-400' :
                    tx.status === 'pendente' ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {tx.status === 'concluido' ? 'Concluído' : tx.status === 'pendente' ? 'Pendente' : 'Cancelado'}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              Nenhuma transação encontrada com os filtros selecionados.
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="p-4 bg-[#1A1A24]/50 border-t border-white/5 flex justify-between items-center">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 disabled:opacity-50 rounded-lg text-xs font-bold transition-colors"
            >
              Anterior
            </button>
            <span className="text-xs text-gray-400">
              Página {currentPage} de {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 disabled:opacity-50 rounded-lg text-xs font-bold transition-colors"
            >
              Próxima
            </button>
          </div>
        )}
      </div>

      {/* Transaction Detail Modal */}
      {selectedTx && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#13131A] border border-white/10 rounded-3xl max-w-md w-full p-6 relative overflow-hidden">
            <button 
              onClick={() => setSelectedTx(null)}
              className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            <div className="text-center pb-6 border-b border-white/5">
              <div className="inline-flex p-3 bg-gradient-primary rounded-2xl mb-3">
                <FileText className="text-[#0A0A0F]" size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Comprovante de Transação</h3>
              <p className="text-xs text-gray-500">NovaPay S.A.</p>
            </div>

            <div className="py-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Tipo de transação:</span>
                <span className="font-bold text-white uppercase">{selectedTx.type === 'entrada' ? 'Recebimento' : 'Pagamento'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Valor:</span>
                <span className={`font-bold ${selectedTx.type === 'entrada' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrency(selectedTx.amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Data e Hora:</span>
                <span className="font-bold text-white">{formatDate(selectedTx.date)} às {formatTime(selectedTx.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Descrição:</span>
                <span className="font-bold text-white">{selectedTx.title}</span>
              </div>
              {selectedTx.description && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Mensagem:</span>
                  <span className="font-bold text-white">{selectedTx.description}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                  selectedTx.status === 'concluido' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {selectedTx.status === 'concluido' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                  {selectedTx.status === 'concluido' ? 'Concluído' : 'Pendente'}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-3">
              <button
                onClick={handleDownloadReceipt}
                className="flex-1 py-3 bg-gradient-primary text-[#0A0A0F] font-bold rounded-xl text-xs hover:scale-[1.01] transition-all"
              >
                Baixar Comprovante
              </button>
              <button
                onClick={() => setSelectedTx(null)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatementScreen;