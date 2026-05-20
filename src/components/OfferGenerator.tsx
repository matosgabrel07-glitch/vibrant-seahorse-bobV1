"use client";

import React, { useState } from 'react';
import { Sparkles, Copy, Check, HelpCircle } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

interface OfferGeneratorProps {
  selectedModelTitle: string;
  defaultPrice: string;
}

const OfferGenerator: React.FC<OfferGeneratorProps> = ({ selectedModelTitle, defaultPrice }) => {
  const [niche, setNiche] = useState('Clínicas de Estética');
  const [painPoint, setPainPoint] = useState('Falta de clientes recorrentes e agenda vazia');
  const [solution, setSolution] = useState('Sistema de captação automática de leads qualificados no Instagram');
  const [bonus, setBonus] = useState('Treinamento de vendas para a secretária fechar os leads');
  const [guarantee, setGuarantee] = useState('Se não gerarmos pelo menos 15 novos agendamentos em 30 dias, trabalhamos de graça até conseguir');
  const [price, setPrice] = useState(defaultPrice || '1500');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = `
🔥 PROPOSTA IRRECUSÁVEL: ${selectedModelTitle} para ${niche}

🎯 O PROBLEMA QUE RESOLVEMOS:
"${painPoint}"

💡 NOSSA SOLUÇÃO:
${solution}

🎁 BÔNUS EXCLUSIVO:
${bonus}

🛡️ GARANTIA DE RISCO ZERO:
${guarantee}

💰 INVESTIMENTO:
Apenas R$ ${price}/mês (Sem contratos de fidelidade longos)

👉 Quer ver como isso funcionaria para o seu negócio? Responda com "QUERO" para agendarmos uma demonstração rápida de 15 minutos.
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    showSuccess("Oferta copiada para a área de transferência!");
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
          <Sparkles size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Gerador de Script de Vendas</h3>
          <p className="text-xs text-gray-500">Crie uma oferta de alto valor baseada no modelo selecionado</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Nicho de Atuação (Quem é o cliente?)
            </label>
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="Ex: Clínicas de Estética, Dentistas, Construtoras"
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              A Maior Dor do Cliente
            </label>
            <input
              type="text"
              value={painPoint}
              onChange={(e) => setPainPoint(e.target.value)}
              placeholder="Ex: Falta de clientes recorrentes"
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Sua Solução (O que você vai entregar)
            </label>
            <textarea
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              rows={2}
              placeholder="Ex: Sistema de captação automática de leads..."
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Bônus Irresistível (Aumenta o valor percebido)
            </label>
            <input
              type="text"
              value={bonus}
              onChange={(e) => setBonus(e.target.value)}
              placeholder="Ex: Treinamento de vendas para a secretária"
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Garantia de Risco Zero (Quebra todas as objeções)
            </label>
            <input
              type="text"
              value={guarantee}
              onChange={(e) => setGuarantee(e.target.value)}
              placeholder="Ex: Se não der resultado em 30 dias, devolvemos o dinheiro"
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Preço Cobrado (R$)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-400 text-sm">R$</span>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="flex flex-col justify-between bg-slate-50 dark:bg-slate-950 rounded-xl p-5 border border-slate-100 dark:border-slate-900">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                Visualização do Script de Vendas
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 px-2.5 py-1.5 rounded-lg transition-colors text-gray-600 dark:text-gray-300"
              >
                {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                {copied ? 'Copiado!' : 'Copiar Script'}
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300 font-mono bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-100 dark:border-gray-800 max-h-[380px] overflow-y-auto text-left">
              <p className="text-indigo-600 dark:text-indigo-400 font-bold">🔥 PROPOSTA IRRECUSÁVEL: {selectedModelTitle} para {niche || '___'}</p>
              
              <div>
                <p className="text-xs text-gray-400 font-sans font-semibold uppercase">🎯 O PROBLEMA QUE RESOLVEMOS:</p>
                <p className="italic">"{painPoint || '___'}"</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 font-sans font-semibold uppercase">💡 NOSSA SOLUÇÃO:</p>
                <p>{solution || '___'}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 font-sans font-semibold uppercase">🎁 BÔNUS EXCLUSIVO:</p>
                <p>{bonus || '___'}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 font-sans font-semibold uppercase">🛡️ GARANTIA DE RISCO ZERO:</p>
                <p className="text-emerald-600 dark:text-emerald-400 font-semibold">{guarantee || '___'}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 font-sans font-semibold uppercase">💰 INVESTIMENTO:</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">Apenas R$ {price || '0'}/mês</p>
                <p className="text-xs text-gray-400 font-sans">(Sem contratos de fidelidade longos)</p>
              </div>

              <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                <p className="text-xs text-gray-500">👉 Quer ver como isso funcionaria para o seu negócio? Responda com "QUERO" para agendarmos uma demonstração rápida de 15 minutos.</p>
              </div>
            </div>
          </div>

          <div className="mt-4 text-xs text-gray-500 flex items-start gap-1.5">
            <HelpCircle size={14} className="text-indigo-500 shrink-0 mt-0.5" />
            <span>Envie este script de forma personalizada via Direct do Instagram, WhatsApp ou LinkedIn para donos de negócios locais. É a forma mais rápida de fechar clientes sem gastar nada.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferGenerator;