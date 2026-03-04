import React from 'react';
import { BookOpen, Clock, Target, Lightbulb, LucideIcon } from 'lucide-react';
import { MetricDetail } from '../types';

interface MetricsTableProps {
  metrics: MetricDetail[];
}

const IconMap: Record<string, LucideIcon> = {
  book: BookOpen,
  clock: Clock,
  target: Target,
  lightbulb: Lightbulb,
};

const MetricsTable: React.FC<MetricsTableProps> = ({ metrics }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">Detalhamento dos Indicadores</h3>
        <p className="text-sm text-gray-600">Comparativo de desempenho entre os perfis de leitores.</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-white uppercase">
            <tr>
              <th className="px-6 py-4 bg-gray-50 text-gray-500 font-bold border-b border-gray-200 w-1/3">Indicador</th>
              <th className="px-6 py-4 bg-cyan-200 text-cyan-900 text-center w-1/5">Pré-leitor</th>
              <th className="px-6 py-4 bg-cyan-500 text-white text-center w-1/5">Leitor Iniciante</th>
              <th className="px-6 py-4 bg-blue-600 text-white text-center w-1/5">Leitor Fluente</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric, index) => {
              const Icon = IconMap[metric.icon];
              return (
                <tr key={index} className="bg-white border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-6 font-medium text-gray-900">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-gray-400 uppercase tracking-wider">{metric.category}</span>
                      <span>{metric.label}</span>
                    </div>
                  </td>
                  
                  {['preReader', 'beginner', 'fluent'].map((key) => {
                    const value = metric[key as keyof MetricDetail];
                    const isApplicable = value !== 'N/A';
                    
                    return (
                      <td key={key} className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Icon className={`w-6 h-6 ${isApplicable ? 'text-gray-700' : 'text-gray-300'}`} />
                          {isApplicable ? (
                            <span className="text-lg font-bold text-gray-900">
                              {value}
                              {metric.max && <span className="text-sm text-gray-500 font-normal"> de {metric.max}</span>}
                              {metric.category.includes("Taxa") && <span className="text-sm text-gray-500 font-normal">%</span>}
                            </span>
                          ) : (
                            <span className="text-xs text-gray-400 italic text-center max-w-[100px]">
                              Não se aplica a este nível
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MetricsTable;