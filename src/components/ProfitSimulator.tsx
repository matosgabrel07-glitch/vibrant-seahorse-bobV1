"use client";

import React, { useState } from 'react';
import { DollarSign, Users, ArrowUpRight, ShieldAlert, Percent } from 'lucide-react';

interface ProfitSimulatorProps {
  initialPrice: number;
}

const ProfitSimulator: React.FC<ProfitSimulatorProps> = ({ initialPrice }) => {
  const [pricePerClient, setPricePerClient] = useState(initialPrice || 1500);
  const [clientsCount, setClientsCount] = useState(3);
  const [monthlyCosts, setMonthlyCosts] = useState(150); // Ferramentas básicas

  const grossRevenue = pricePerClient * clientsCount;
  const netProfit = Math.max(0, grossRevenue - monthlyCosts);
  const profitMargin = grossRevenue > 0 ? ((netProfit / grossRevenue) * 100).toFixed(0) : '0';
  const roi = monthlyCosts > 0 ? ((netProfit / monthlyCosts) * 100).toFixed(0) : '0';

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
          <DollarSign size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Simulador de Lucro & ROI</h3>
          <p className="text-xs text-gray-500">Ajuste os valores para ver o poder de escala do seu negócio</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sliders */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Preço Cobrado por Cliente (Mensal)
              </label>
              <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                R$ {pricePerClient.toLocaleString('pt-BR')}
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="5000"
              step="100"
              value={pricePerClient}
              onChange={(e) => setPricePerClient(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>R$ 500</span>
              <span>R$ 5.000</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Quantidade de Clientes Ativos
              </label>
              <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {clientsCount} {clientsCount === 1 ? 'Cliente' : 'Clientes'}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={clientsCount}
              onChange={(e) => setClientsCount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1 cliente</span>
              <span>20 clientes</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Custos Operacionais Mensais (Ferramentas/Internet)
              </label>
              <span className="text-lg font-bold text-rose-600 dark:text-rose-400">
                R$ {monthlyCosts.toLocaleString('pt-BR')}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="50"
              value={monthlyCosts}
              onChange={(e) => setMonthlyCosts(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>R$ 0 (Grátis)</span>
              <span>R$ 1.000</span>
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-indigo-950 text-white rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-800/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
          
          <div className="space-y-6 z-10">
            <div>
              <p className="text-xs text-indigo-300 uppercase tracking-wider font-semibold">Faturamento Bruto</p>
              <p className="text-2xl font-extrabold">R$ {grossRevenue.toLocaleString('pt-BR')}</p>
            </div>

            <div>
              <p className="text-xs text-emerald-400 uppercase tracking-wider font-semibold flex items-center gap-1">
                Lucro Líquido Estimado <ArrowUpRight size={14} />
              </p>
              <p className="text-4xl font-black text-emerald-400">R$ {netProfit.toLocaleString('pt-BR')}</p>
              <p className="text-xs text-indigo-200 mt-1">Margem de Lucro: {profitMargin}%</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-indigo-800">
              <div>
                <p className="text-[10px] text-indigo-300 uppercase font-semibold">Retorno (ROI)</p>
                <p className="text-lg font-bold text-emerald-400">+{roi}%</p>
              </div>
              <div>
                <p className="text-[10px] text-indigo-300 uppercase font-semibold">Custo p/ Cliente</p>
                <p className="text-lg font-bold">R$ {(clientsCount > 0 ? (monthlyCosts / clientsCount) : 0).toFixed(0)}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-indigo-900/50 border border-indigo-800 rounded-lg p-3 text-xs text-indigo-200 z-10">
            💡 Com apenas <strong className="text-white">{clientsCount} clientes</strong> cobrando <strong className="text-white">R$ {pricePerClient}</strong>, você já garante uma renda recorrente de <strong className="text-emerald-400">R$ {netProfit.toLocaleString('pt-BR')}</strong> trabalhando de casa!
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfitSimulator;