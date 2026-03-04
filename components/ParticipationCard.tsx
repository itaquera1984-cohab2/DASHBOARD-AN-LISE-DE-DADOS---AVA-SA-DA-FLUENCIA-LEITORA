import React from 'react';
import { ParticipationData } from '../types';

interface ParticipationCardProps {
  data: ParticipationData;
}

const ParticipationCard: React.FC<ParticipationCardProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-full">
      <div className="p-6 border-b border-gray-50">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Participação</p>
            <h3 className="text-xl font-bold text-gray-900 leading-tight">
              Como foi a adesão dos estudantes a essa avaliação?
            </h3>
          </div>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          Os dados de participação são o primeiro indicador cuja análise é essencial para compreender e interpretar corretamente os resultados. Uma taxa acima de 80% garante representatividade.
        </p>
      </div>
      
      <div className="p-6 bg-gray-50/50">
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-500 mb-1">Taxa de participação (avaliados/previstos)</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extrabold text-gray-900">{data.rate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${data.rate}%` }}></div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Estudantes Previstos</span>
            <span className="font-bold text-gray-900">{data.predicted}</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-gray-200">
            <span className="text-sm text-gray-600">Estudantes Presentes</span>
            <span className="font-bold text-gray-900">{data.present}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Participação Efetiva</span>
            <span className="font-bold text-gray-900">{data.effective}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParticipationCard;