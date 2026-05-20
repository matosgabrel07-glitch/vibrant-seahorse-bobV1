"use client";

import React, { useState } from 'react';
import { MadeWithDyad } from "@/components/made-with-dyad";
import OfferCard, { BusinessModel } from "@/components/OfferCard";
import OfferGenerator from "@/components/OfferGenerator";
import ProfitSimulator from "@/components/ProfitSimulator";
import ActionPlan from "@/components/ActionPlan";
import { Sparkles, DollarSign, TrendingUp, ShieldCheck, Zap, HelpCircle, Flame } from 'lucide-react';

const BUSINESS_MODELS: BusinessModel[] = [
  {
    id: 'performance-traffic',
    title: 'Gestão de Tráfego por Performance (Coparticipação)',
    description: 'Anuncie empresas locais no Facebook/Instagram. Em vez de cobrar uma mensalidade fixa alta, cobre um valor mínimo de setup + 10% a 20% de comissão sobre as vendas geradas. Venda extremamente fácil.',
    investment: 'R$ 0 (O cliente paga o anúncio)',
    difficulty: 'Médio',
    potential: 'R$ 8.000 - R$ 25.000/mês',
    margin: '95%',
    aggressiveness: 'Ultra-Agressivo 🔥',
    skillsNeeded: ['Meta Ads', 'Páginas de Vendas', 'Negociação'],
    howItWorks: 'Você aborda o cliente e diz: "Eu coloco os clientes na sua porta. Se você vender, eu ganho uma comissão. Se você não vender, você não me deve nada pelo meu serviço". O cliente só paga a verba de anúncio direta para o Facebook.',
    exampleOffer: {
      hook: 'Eu coloco clientes prontos para comprar na sua empresa. Se eu não gerar vendas, você não me paga um único centavo de comissão.',
      service: 'Gestão completa de anúncios online focada em vendas diretas.',
      price: '1000'
    }
  },
  {
    id: 'sales-recovery',
    title: 'Recuperação de Vendas Perdidas (LTV & Churn)',
    description: 'Recupere carrinhos abandonados, boletos vencidos e clientes antigos para infoprodutores, e-commerces ou clínicas estéticas. Cobre de 20% a 30% de comissão sobre cada venda recuperada.',
    investment: 'R$ 0 (Apenas WhatsApp)',
    difficulty: 'Fácil',
    potential: 'R$ 4.000 - R$ 15.000/mês',
    margin: '99%',
    aggressiveness: 'Ultra-Agressivo 🔥',
    skillsNeeded: ['WhatsApp Business', 'Persuasão', 'Contorno de Objeções'],
    howItWorks: 'Você entra em contato com empresas que vendem online e pede a lista de clientes que geraram boleto e não pagaram, ou que abandonaram o carrinho. Você liga ou manda mensagem no WhatsApp para fechar a venda e fica com uma fatia generosa.',
    exampleOffer: {
      hook: 'Vou recuperar o dinheiro que você já perdeu hoje. Só recebo se eu colocar dinheiro de volta no seu caixa.',
      service: 'Recuperação ativa de vendas via WhatsApp e telefone.',
      price: '500'
    }
  },
  {
    id: 'high-ticket-funnel',
    title: 'Funil de Vendas High-Ticket para Mentores',
    description: 'Crie funis simples de WhatsApp ou VSL (Vídeo de Vendas) para profissionais liberais (médicos, advogados, mentores) venderem serviços de R$ 3.000 a R$ 10.000.',
    investment: 'R$ 0',
    difficulty: 'Médio',
    potential: 'R$ 10.000 - R$ 30.000/mês',
    margin: '90%',
    aggressiveness: 'Agressivo',
    skillsNeeded: ['Copywriting', 'Estrutura de Funil', 'Páginas Simples'],
    howItWorks: 'Desenhe um fluxo onde o lead assiste a um vídeo curto e clica para agendar uma sessão estratégica no WhatsApp. Você cobra um valor alto de setup (R$ 3.000 a R$ 5.000) por esse funil pronto.',
    exampleOffer: {
      hook: 'Construímos o funil exato para você atrair clientes dispostos a pagar R$ 5.000+ na sua mentoria ou consulta, de forma automática.',
      service: 'Criação de Página de Vendas + Roteiro de VSL + Automação de Agendamento.',
      price: '4000'
    }
  },
  {
    id: 'google-maps-express',
    title: 'Otimização de Google Maps (SEO Local)',
    description: 'Ajude comércios locais a aparecerem no topo das buscas do Google Maps. Quase nenhum dono de negócio sabe fazer isso e o resultado é imediato.',
    investment: 'R$ 0',
    difficulty: 'Fácil',
    potential: 'R$ 3.000 - R$ 8.000/mês',
    margin: '98%',
    aggressiveness: 'Moderado',
    skillsNeeded: ['Google Meu Negócio', 'Prospecção', 'Fotos de Celular'],
    howItWorks: 'Você aborda empresas que estão mal posicionadas ou sem fotos no Google Maps, oferece para atualizar o perfil delas e cobrar uma taxa única ou mensal de manutenção.',
    exampleOffer: {
      hook: 'Colocamos sua empresa nas primeiras posições do Google Maps para atrair clientes que já estão procurando seu serviço hoje.',
      service: 'Otimização completa de perfil, fotos profissionais e estratégia de avaliações de clientes.',
      price: '1200'
    }
  }
];

const Index = () => {
  const [selectedModel, setSelectedModel] = useState<BusinessModel>(BUSINESS_MODELS[0]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 pb-12">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-8 px-4 sticky top-0 z-50 backdrop-blur-md bg-white/90 dark:bg-gray-900/90">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-600 text-white rounded-2xl shadow-lg shadow-red-200 dark:shadow-none">
              <Flame size={28} className="animate-pulse" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                MÁQUINA DE OFERTAS <span className="text-red-600 dark:text-red-500">ULTRA-AGRESSIVAS</span>
              </h1>
              <p className="text-xs text-gray-500 font-medium">
                Risco zero para o cliente, lucro absurdo e rápido para você.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/30 px-4 py-2 rounded-2xl">
            <div className="p-1.5 bg-red-600 text-white rounded-lg">
              <Zap size={18} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-red-600 dark:text-red-400 font-bold uppercase">Estratégia de Caixa Rápido</p>
              <p className="text-xs text-gray-600 dark:text-gray-300 font-semibold">Feche clientes em até 48 horas</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-12">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 px-3 py-1.5 rounded-full">
            🔥 O Segredo dos Milionários de Garagem
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight">
            Como fazer muito dinheiro usando <span className="text-red-600 dark:text-red-500">o caixa do próprio cliente</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
            Para ganhar muito dinheiro rápido sem ter capital, você precisa de uma **Oferta Irrecusável de Performance ou High-Ticket**. Ao assumir o risco do cliente ou cobrar comissão sobre o lucro que você gera, a barreira de entrada cai para zero.
          </p>
        </section>

        {/* Step 1: Choose Business Model */}
        <section className="space-y-6">
          <div className="text-left">
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-red-600 text-white text-sm font-bold">1</span>
              Escolha seu Modelo de Negócio Altamente Lucrativo
            </h3>
            <p className="text-sm text-gray-500 ml-9">Selecione um modelo abaixo para simular ganhos e gerar o script de vendas agressivo.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_MODELS.map((model) => (
              <OfferCard
                key={model.id}
                model={model}
                onSelect={setSelectedModel}
                isSelected={selectedModel.id === model.id}
              />
            ))}
          </div>
        </section>

        {/* Selected Model Details */}
        {selectedModel && (
          <section className="bg-red-50/30 dark:bg-red-950/10 border border-red-100 dark:border-red-900/30 rounded-2xl p-6 text-left space-y-4">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <Zap size={20} className="animate-pulse" />
              <h4 className="font-bold text-lg">Como funciona a estratégia: {selectedModel.title}</h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {selectedModel.howItWorks}
            </p>
            <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-xs space-y-1">
              <p className="font-bold text-red-500 uppercase">Gancho de Vendas Agressivo:</p>
              <p className="italic text-gray-800 dark:text-gray-200 text-sm">"{selectedModel.exampleOffer.hook}"</p>
            </div>
          </section>
        )}

        {/* Step 2: Profit Simulator */}
        <section className="space-y-6">
          <div className="text-left">
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-red-600 text-white text-sm font-bold">2</span>
              Simule seus Ganhos e Metas de Escala
            </h3>
            <p className="text-sm text-gray-500 ml-9">Veja o poder de escala ao cobrar valores maiores ou comissões agressivas.</p>
          </div>

          <ProfitSimulator 
            initialPrice={Number(selectedModel?.exampleOffer.price || 1500)} 
          />
        </section>

        {/* Step 3: Offer Generator */}
        <section className="space-y-6">
          <div className="text-left">
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-red-600 text-white text-sm font-bold">3</span>
              Gere seu Script de Vendas "Faca nos Dentes"
            </h3>
            <p className="text-sm text-gray-500 ml-9">Alterne para o modo **Ultra-Agressivo** para usar gatilhos mentais de escassez e risco zero.</p>
          </div>

          <OfferGenerator 
            selectedModelTitle={selectedModel?.title || 'Serviço Digital'} 
            defaultPrice={selectedModel?.exampleOffer.price || '1500'}
          />
        </section>

        {/* Step 4: Action Plan */}
        <section className="space-y-6">
          <div className="text-left">
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-red-600 text-white text-sm font-bold">4</span>
              Plano de Execução Rápida de 7 Dias
            </h3>
            <p className="text-sm text-gray-500 ml-9">Siga o cronograma diário para fechar seu primeiro contrato de alta margem.</p>
          </div>

          <ActionPlan />
        </section>

        {/* FAQ / Tips */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 text-left space-y-6">
          <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="text-red-600" />
            Regras de Ouro para Vendas de Alta Conversão
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <h4 className="font-bold text-red-600 dark:text-red-400">1. O Risco tem que ser seu, não do cliente</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Se você não tem portfólio, o cliente tem medo de perder dinheiro com você. Quando você diz "Se eu não der resultado, eu te pago R$ 500 pelo seu tempo", você destrói qualquer objeção de compra.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-red-600 dark:text-red-400">2. Crie Escassez Real</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Nunca diga que tem vagas ilimitadas. Diga: "Só consigo atender mais 1 empresa este mês para garantir foco total". Isso ativa o gatilho de urgência e faz o cliente fechar rápido.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-red-600 dark:text-red-400">3. Use o Dinheiro do Cliente para as Ferramentas</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Ao fechar um contrato de performance, peça uma taxa de setup inicial (ex: R$ 500 a R$ 1.000) para cobrir custos de ferramentas. Assim, você nunca tira dinheiro do seu próprio bolso.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-red-600 dark:text-red-400">4. Foque em Nichos com Dinheiro</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Não tente vender para quem está quebrando. Foque em clínicas de estética, dentistas, construtoras, advogados e médicos. Eles têm margem alta e pagam R$ 2.000 a R$ 5.000 sem piscar se virem retorno.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 dark:border-gray-800 mt-12 pt-6">
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default Index;