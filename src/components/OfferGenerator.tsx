"use client";

import React, { useState } from 'react';
import { Sparkles, Copy, Check, HelpCircle, Flame, ShieldAlert } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

interface OfferGeneratorProps {
  selectedModelTitle: string;
  defaultPrice: string;
  aggressiveHook?: string;
}

const OfferGenerator: React.FC<OfferGeneratorProps> = ({ selectedModelTitle, defaultPrice, aggressiveHook }) => {
  const [niche, setNiche] = useState('Clínicas de Estética');
  const [painPoint, setPainPoint] = useState('Falta de clientes recorrentes e agenda vazia');
  const [solution, setSolution] = useState('Sistema de captação automática de leads qualificados no Instagram');
  const [bonus, setBonus] = useState('Treinamento de vendas para a secretária fechar os leads');
  const [guarantee, setGuarantee] = useState('Se não gerarmos pelo menos 15 novos agendamentos em 30 dias, trabalhamos de graça até conseguir');
  const [price, setPrice] = useState(defaultPrice || '1500');
  const [tone, setTone] = useState<'standard' | 'aggressive'>('aggressive');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = tone === 'aggressive' ? `
🚨 ALERTA DE OPORTUNIDADE ÚNICA: Apenas para donos de ${niche} sérios.

Eu vou ser direto: eu sei que você está cansado de "agências" que prometem mundos e fundos e só te dão despesas e desculpas como "${painPoint}".

Por isso, eu criei uma proposta onde o RISCO É 100% MEU.

💡 O QUE EU VOU FAZER POR VOCÊ:
Vou implementar o nosso ${solution}.

🎁 BÔNUS EXCLUSIVO (SÓ PARA OS 2 PRIMEIROS):
${bonus} (Valor real de R$ 2.000, grátis para você).

🛡️ GARANTIA INSANA (RISCO ZERO):
${guarantee}. Se eu falhar, eu te pago R$ 500 do meu próprio bolso pelo seu tempo perdido. Sem letras miúdas.

💰 INVESTIMENTO:
Apenas R$ ${price}/mês. Sem contrato de fidelidade. Se não der lucro, você cancela.

⚠️ SÓ TENHO VAGA PARA MAIS 1 EMPRESA ESTE MÊS.
Se você quer parar de perder clientes para a concorrência, responda "QUERO" agora mesmo. Se deixar para amanhã, seu concorrente vai fechar antes de você.
    `.trim() : `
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
    showSuccess("Script copiado com sucesso! 🚀");
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
            <Flame size={20} className="animate-pulse" />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Gerador de Script de Vendas de Alta Conversão</h3>
            <p className="text-xs text-gray-500">Crie uma oferta irresistível com gatilhos mentais pesados</p>
          </div>
        </div>

        {/* Tone Selector */}
        <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setTone('standard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              tone === 'standard'
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Profissional
          </button>
          <button
            onClick={() => setTone('aggressive')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
              tone === 'aggressive'
                ? 'bg-red-600 text-white shadow-md shadow-red-200 dark:shadow-none'
                : 'text-gray-500 hover:text-red-600'
            }`}
          >
            <Flame size={12} />
            Ultra-Agressivo 🔥
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Inputs */}
        <div className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Nicho de Atuação (Quem é o cliente?)
            </label>
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="Ex: Clínicas de Estética, Dentistas, Construtoras"
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              A Maior Dor do Cliente (O que tira o sono dele?)
            </label>
            <input
              type="text"
              value={painPoint}
              onChange={(e) => setPainPoint(e.target.value)}
              placeholder="Ex: Falta de clientes recorrentes"
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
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
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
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
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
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
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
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
                className="w-full pl-9 pr-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="flex flex-col justify-between bg-slate-50 dark:bg-slate-950 rounded-xl p-5 border border-slate-100 dark:border-slate-900">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider flex items-center gap-1">
                <Flame size={12} />
                Script Pronto para Copiar
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors font-bold shadow-md shadow-red-100 dark:shadow-none"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copiado!' : 'Copiar Script'}
              </button>
            </div>

            {tone === 'aggressive' ? (
              <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300 font-mono bg-white dark:bg-gray-900 p-4 rounded-lg border-2 border-red-100 dark:border-red-950/30 max-h-[380px] overflow-y-auto text-left">
                <p className="text-red-600 dark:text-red-400 font-bold">🚨 ALERTA DE OPORTUNIDADE ÚNICA: Apenas para donos de {niche || '___'} sérios.</p>
                
                <p>Eu vou ser direto: eu sei que você está cansado de "agências" que prometem mundos e fundos e só te dão despesas e desculpas como <span className="italic font-semibold">"{painPoint || '___'}"</span>.</p>
                
                <p className="font-bold text-gray-900 dark:text-white">Por isso, eu criei uma proposta onde o RISCO É 100% MEU.</p>

                <div>
                  <p className="text-xs text-red-500 font-sans font-bold uppercase">💡 O QUE EU VOU FAZER POR VOCÊ:</p>
                  <p>Vou implementar o nosso <span className="font-semibold text-gray-900 dark:text-white">{solution || '___'}</span>.</p>
                </div>

                <div>
                  <p className="text-xs text-red-500 font-sans font-bold uppercase">🎁 BÔNUS EXCLUSIVO (SÓ PARA OS 2 PRIMEIROS):</p>
                  <p>{bonus || '___'} <span className="text-emerald-600 font-bold">(Valor real de R$ 2.000, grátis para você)</span>.</p>
                </div>

                <div>
                  <p className="text-xs text-red-500 font-sans font-bold uppercase">🛡️ GARANTIA INSANA (RISCO ZERO):</p>
                  <p className="text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/20 p-2 rounded border border-red-100 dark:border-red-900/30">
                    {guarantee || '___'}. Se eu falhar, eu te pago R$ 500 do meu próprio bolso pelo seu tempo perdido. Sem letras miúdas.
                  </p>
                </div>

                <div>
                  <p className="text-xs text-red-500 font-sans font-bold uppercase">💰 INVESTIMENTO:</p>
                  <p className="text-lg font-black text-gray-900 dark:text-white">Apenas R$ {price || '0'}/mês</p>
                  <p className="text-xs text-gray-400 font-sans">(Sem contrato de fidelidade. Se não der lucro, você cancela.)</p>
                </div>

                <div className="pt-2 border-t border-red-100 dark:border-red-950/30">
                  <p className="text-xs text-red-600 font-bold">⚠️ SÓ TENHO VAGA PARA MAIS 1 EMPRESA ESTE MÊS.</p>
                  <p className="text-xs text-gray-500">Se você quer parar de perder clientes para a concorrência, responda "QUERO" agora mesmo. Se deixar para amanhã, seu concorrente vai fechar antes de você.</p>
                </div>
              </div>
            ) : (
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
            )}
          </div>

          <div className="mt-4 text-xs text-gray-500 flex items-start gap-1.5 bg-red-50 dark:bg-red-950/10 p-3 rounded-lg border border-red-100 dark:border-red-950/20">
            <ShieldAlert size={16} className="text-red-500 shrink-0 mt-0.5" />
            <span className="text-left text-red-800 dark:text-red-300">
              <strong>Por que o tom Ultra-Agressivo funciona?</strong> Ele elimina a maior barreira de compra: o medo de perder dinheiro. Ao assumir o risco e usar escassez real, você força o cliente a tomar uma decisão imediata.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferGenerator;