"use client";

import React, { useState } from 'react';
import { Calendar, CheckCircle2, Circle, Award, ArrowRight } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

interface Task {
  id: number;
  day: string;
  title: string;
  description: string;
  completed: boolean;
}

const ActionPlan: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      day: 'Dia 1',
      title: 'Definição do Nicho e Oferta',
      description: 'Escolha um nicho específico (ex: dentistas) e use o Gerador de Ofertas para criar seu script de vendas.',
      completed: false,
    },
    {
      id: 2,
      day: 'Dia 2',
      title: 'Estruturação do Perfil Profissional',
      description: 'Ajuste sua bio do Instagram ou LinkedIn para deixar claro o problema que você resolve e para quem.',
      completed: false,
    },
    {
      id: 3,
      day: 'Dia 3',
      title: 'Mapeamento de Leads (Lista de Prospecção)',
      description: 'Encontre 30 perfis de potenciais clientes no Instagram ou Google Maps na sua região.',
      completed: false,
    },
    {
      id: 4,
      day: 'Dia 4',
      title: 'Primeiro Contato (Abordagem Fria)',
      description: 'Envie o script personalizado para os 30 leads mapeados. Foque em gerar curiosidade e agendar uma conversa de 15 min.',
      completed: false,
    },
    {
      id: 5,
      day: 'Dia 5',
      title: 'Reuniões de Demonstração',
      description: 'Apresente como sua solução funciona de forma simples, focando no retorno financeiro que o cliente terá.',
      completed: false,
    },
    {
      id: 6,
      day: 'Dia 6',
      title: 'Quebra de Objeções e Fechamento',
      description: 'Use a garantia de risco zero para fechar o primeiro contrato. Peça 50% de sinal ou use o modelo de pagamento mensal.',
      completed: false,
    },
    {
      id: 7,
      day: 'Dia 7',
      title: 'Entrega do Serviço e Overdelivery',
      description: 'Entregue o combinado com excelência e dê um bônus surpresa para garantir a retenção do cliente.',
      completed: false,
    },
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === id) {
          const nextState = !task.completed;
          if (nextState) {
            showSuccess(`Parabéns! Você concluiu o ${task.day}! 🚀`);
          }
          return { ...task, completed: nextState };
        }
        return task;
      })
    );
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercentage = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
            <Calendar size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Plano de Ação de 7 Dias</h3>
            <p className="text-xs text-gray-500">Siga este passo a passo para fechar seu primeiro cliente</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-950 px-4 py-2 rounded-xl border border-slate-100 dark:border-slate-900">
          <div className="text-right">
            <p className="text-[10px] text-gray-400 uppercase font-bold">Progresso</p>
            <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{progressPercentage}% Concluído</p>
          </div>
          <div className="w-24 bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-500" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div 
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 text-left ${
              task.completed 
                ? 'bg-emerald-50/30 border-emerald-100 dark:bg-emerald-950/10 dark:border-emerald-900/30' 
                : 'bg-white hover:bg-slate-50/50 border-gray-100 dark:bg-gray-900 dark:border-gray-800'
            }`}
          >
            <button className="mt-0.5 shrink-0">
              {task.completed ? (
                <CheckCircle2 className="text-emerald-500" size={20} />
              ) : (
                <Circle className="text-gray-300 dark:text-gray-700 hover:text-indigo-500" size={20} />
              )}
            </button>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  task.completed 
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' 
                    : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400'
                }`}>
                  {task.day}
                </span>
                <h4 className={`text-sm font-bold ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900 dark:text-white'}`}>
                  {task.title}
                </h4>
              </div>
              <p className={`text-xs ${task.completed ? 'text-gray-400 line-through' : 'text-gray-600 dark:text-gray-300'}`}>
                {task.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {progressPercentage === 100 && (
        <div className="mt-6 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2 bg-emerald-500 text-white rounded-lg">
            <Award size={24} />
          </div>
          <div className="text-left">
            <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400">Você está pronto para faturar!</h4>
            <p className="text-xs text-emerald-600 dark:text-emerald-500">Você completou todas as etapas de preparação. Agora é hora de executar com consistência!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionPlan;