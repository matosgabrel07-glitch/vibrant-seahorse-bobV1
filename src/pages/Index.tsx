"use client";

import React, { useState } from 'react';
import { MadeWithDyad } from "@/components/made-with-dyad";
import OfferCard, { BusinessModel } from "@/components/OfferCard";
import OfferGenerator from "@/components/OfferGenerator";
import ProfitSimulator from "@/components/ProfitSimulator";
import ActionPlan from "@/components/ActionPlan";
import { Sparkles, DollarSign, TrendingUp, ShieldCheck, Zap, HelpCircle } from 'lucide-react';

const BUSINESS_MODELS: BusinessModel[] = [
  {
    id: 'google-maps',
    title: 'Otimização de Google Maps (SEO Local)',
    description: 'Ajude comércios locais (restaurantes, clínicas, lojas) a aparecerem no topo das buscas do Google Maps. Quase nenhum dono de negócio sabe fazer isso.',
    investment: 'R$ 0 (Apenas seu tempo)',
    difficulty: 'Fácil',
    potential: 'R$ 3.000 - R$ 8.000/mês',
    margin: '98%',
    skillsNeeded: ['Google Meu Negócio', 'Prospecção', 'Fotos de Celular'],
    howItWorks: 'Você aborda empresas que estão mal posicionadas ou sem fotos no Google Maps, oferece para atualizar o perfil delas e cobrar uma taxa única ou mensal de manutenção.',
    exampleOffer: {
      hook: 'Colocamos sua empresa nas primeiras posições do Google Maps para atrair clientes que já estão procurando seu serviço hoje.',
      service: 'Otimização completa de perfil, fotos profissionais e estratégia de avaliações de clientes.',
      price: '1200'
    }
  },
  {
    id: 'ai-automation',
    title: 'Agência de Automação com IA',
    description: 'Crie chatbots inteligentes para WhatsApp e Instagram que respondem clientes e agendam reuniões de forma 100% automática para empresas locais.',
    investment: 'R$ 50 - R$ 150 (Ferramentas)',
    difficulty: 'Médio',
    potential: 'R$ 5.000 - R$ 15.000/mês',
    margin: '90%',
    skillsNeeded: ['ManyChat', 'ChatGPT API', 'Lógica Simples'],
    howItWorks: 'Configure fluxos de conversa automáticos para responder dúvidas frequentes de clientes e capturar o contato deles para a equipe de vendas.',
    exampleOffer: {
      hook: 'Nunca mais perca um cliente por demora no atendimento. Um robô inteligente que atende e vende 24h por dia no seu WhatsApp.',
      service: 'Criação de Chatbot personalizado integrado com inteligência artificial.',
      price: '2000'
    }
  },
  {
    id: 'dropservicing',
    title: 'Dropservicing (Arbitragem de Serviços)',
    description: 'Venda serviços digitais de alto valor (como criação de sites ou identidade visual) e terceirize a execução com freelancers qualificados por uma fração do preço.',
    investment: 'R$ 0',
    difficulty: 'Médio',
    potential: 'R$ 4.000 - R$ 12.000/mês',
    margin: '60% - 70%',
    skillsNeeded: ['Vendas', 'Gestão de Projetos', 'Comunicação'],
    howItWorks: 'Você fecha um projeto de site por R$ 3.000 com uma empresa local e contrata um desenvolvedor no Workana ou Fiverr por R$ 1.000 para fazer o serviço. Você lucra R$ 2.000 sem precisar programar.',
    exampleOffer: {
      hook: 'Criamos um site profissional de alta conversão para sua empresa se destacar da concorrência e fechar mais vendas online.',
      service: 'Desenvolvimento de Landing Page profissional + Otimização de velocidade.',
      price: '2500'
    }
  },
  {
    id: 'social-media-local',
    title: 'Social Media & Reels para Negócios',
    description: 'Gerencie o Instagram de negócios locais criando Reels e posts estratégicos para atrair seguidores qualificados e transformá-los em clientes.',
    investment: 'R$ 0 (Apenas celular)',
    difficulty: 'Fácil',
    potential: 'R$ 3.000 - R$ 7.000/mês',
    margin: '95%',
    skillsNeeded: ['Canva', 'Edição de Vídeo (CapCut)', 'Criatividade'],
    howItWorks: 'Visite comércios locais, grave vídeos rápidos com o celular, edite no CapCut e publique de forma estratégica para atrair clientes da região.',
    exampleOffer: {
      hook: 'Transformamos o Instagram da sua empresa em uma máquina de atração de clientes locais com vídeos curtos altamente magnéticos.',
      service: 'Criação de 12 posts mensais + 8 Reels editados + Gestão de perfil.',
      price: '1500'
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
            <div className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200 dark:shadow-none">
              <TrendingUp size={28} />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                GERADOR DE OFERTAS <span className="text-indigo-600 dark:text-indigo-400">ALTO LUCRO</span>
              </h1>
              <p className="text-xs text-gray-500 font-medium">
                Baixo investimento inicial, máxima margem de retorno.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/30 px-4 py-2 rounded-2xl">
            <div className="p-1.5 bg-emerald-500 text-white rounded-lg">
              <ShieldCheck size={18} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">Foco em Caixa Rápido</p>
              <p className="text-xs text-gray-600 dark:text-gray-300 font-semibold">Modelos testados e validados</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-12">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400 px-3 py-1.5 rounded-full">
            🚀 Comece Hoje Mesmo
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight">
            Como fazer muito dinheiro usando <span className="text-indigo-600 dark:text-indigo-400">pouquíssimo caixa</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
            O segredo para começar com pouco dinheiro é vender **serviços de alto valor percebido** para empresas. Você não precisa de estoque, funcionários ou escritório. Apenas do seu celular/computador e de uma oferta irrecusável.
          </p>
        </section>

        {/* Step 1: Choose Business Model */}
        <section className="space-y-6">
          <div className="text-left">
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold">1</span>
              Escolha seu Modelo de Negócio de Baixo Custo
            </h3>
            <p className="text-sm text-gray-500 ml-9">Selecione um dos modelos abaixo para simular e gerar sua oferta personalizada.</p>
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
          <section className="bg-indigo-50/30 dark:bg-indigo-950/10 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl p-6 text-left space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Zap size={20} />
              <h4 className="font-bold text-lg">Como funciona o modelo: {selectedModel.title}</h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {selectedModel.howItWorks}
            </p>
            <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-xs space-y-1">
              <p className="font-bold text-gray-500 uppercase">Exemplo de Gancho de Vendas:</p>
              <p className="italic text-gray-800 dark:text-gray-200 text-sm">"{selectedModel.exampleOffer.hook}"</p>
            </div>
          </section>
        )}

        {/* Step 2: Profit Simulator */}
        <section className="space-y-6">
          <div className="text-left">
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold">2</span>
              Simule seus Ganhos e Metas
            </h3>
            <p className="text-sm text-gray-500 ml-9">Veja quanto você pode faturar de acordo com o preço cobrado e número de clientes.</p>
          </div>

          <ProfitSimulator 
            initialPrice={Number(selectedModel?.exampleOffer.price || 1500)} 
          />
        </section>

        {/* Step 3: Offer Generator */}
        <section className="space-y-6">
          <div className="text-left">
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold">3</span>
              Crie sua Oferta Irrecusável
            </h3>
            <p className="text-sm text-gray-500 ml-9">Personalize o script de vendas para enviar diretamente para os seus potenciais clientes.</p>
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
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold">4</span>
              Plano de Execução de 7 Dias
            </h3>
            <p className="text-sm text-gray-500 ml-9">Siga o cronograma diário para tirar a ideia do papel e colocar dinheiro no bolso.</p>
          </div>

          <ActionPlan />
        </section>

        {/* FAQ / Tips */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 text-left space-y-6">
          <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="text-indigo-600" />
            Dicas de Ouro para quem tem Pouco Caixa
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <h4 className="font-bold text-indigo-600 dark:text-indigo-400">1. Cobre 50% de sinal ou use recorrência mensal</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Nunca comece a trabalhar sem receber uma parte antes. Use o dinheiro do próprio cliente (sinal) para pagar qualquer ferramenta necessária. Assim seu custo inicial é literalmente zero.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-indigo-600 dark:text-indigo-400">2. Foque em Overdelivery</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Entregue mais do que o cliente contratou. Se ele fechou a otimização do Google Maps, dê de bônus um post para o Instagram dele. Clientes felizes indicam outros e continuam pagando mensalmente.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-indigo-600 dark:text-indigo-400">3. Use a Garantia de Risco Zero</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Como você está começando e não tem portfólio, tire o risco das costas do cliente. Ofereça trabalhar de graça ou devolver o dinheiro se não gerar resultados em 30 dias. Isso torna a venda extremamente fácil.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-indigo-600 dark:text-indigo-400">4. Consistência na Prospecção</h4>
              <p className="text-gray-600 dark:text-gray-300">
                O segredo das vendas é volume. Se você mandar mensagem para 10 pessoas por dia, terá 300 contatos no mês. Se fechar apenas 2% disso, já são 6 novos clientes recorrentes.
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