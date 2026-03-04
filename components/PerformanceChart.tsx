import React, { useMemo } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { StudentProfile } from '../types';
import { AlertTriangle, TrendingUp, ShieldCheck } from 'lucide-react';

interface PerformanceChartProps {
  municipalData: StudentProfile[];
  networkData: StudentProfile[];
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ municipalData, networkData }) => {
  
  const chartData = useMemo(() => {
    const getVal = (data: StudentProfile[], name: string) => 
      data.find(d => d.name === name)?.percentage || 0;

    return [
      { 
        subject: 'N1', 
        Município: getVal(municipalData, 'Pré-leitor Nível 1'), 
        Rede: getVal(networkData, 'Pré-leitor Nível 1'),
        fullMark: 100
      },
      { 
        subject: 'N2', 
        Município: getVal(municipalData, 'Pré-leitor Nível 2'), 
        Rede: getVal(networkData, 'Pré-leitor Nível 2'),
        fullMark: 100
      },
      { 
        subject: 'N3', 
        Município: getVal(municipalData, 'Pré-leitor Nível 3'), 
        Rede: getVal(networkData, 'Pré-leitor Nível 3'),
        fullMark: 100
      },
      { 
        subject: 'N4', 
        Município: getVal(municipalData, 'Pré-leitor Nível 4'), 
        Rede: getVal(networkData, 'Pré-leitor Nível 4'),
        fullMark: 100
      },
      { 
        subject: 'Iniciante', 
        Município: getVal(municipalData, 'Leitor Iniciante'), 
        Rede: getVal(networkData, 'Leitor Iniciante'),
        fullMark: 100
      },
      { 
        subject: 'Fluente', 
        Município: getVal(municipalData, 'Leitor Fluente'), 
        Rede: getVal(networkData, 'Leitor Fluente'),
        fullMark: 100
      },
    ];
  }, [municipalData, networkData]);

  // Calculations for Analysis
  const getSumN1N2 = (data: StudentProfile[]) => {
    const n1 = data.find(d => d.name === 'Pré-leitor Nível 1')?.percentage || 0;
    const n2 = data.find(d => d.name === 'Pré-leitor Nível 2')?.percentage || 0;
    return n1 + n2;
  };

  const getFluent = (data: StudentProfile[]) => {
    return data.find(d => d.name === 'Leitor Fluente')?.percentage || 0;
  };

  const muniCritical = getSumN1N2(municipalData);
  const netCritical = getSumN1N2(networkData);
  
  const muniFluent = getFluent(municipalData);
  const netFluent = getFluent(networkData);
  
  // Critical Analysis (N1+N2)
  const isMuniEfficient = muniCritical < netCritical;
  const criticalDiff = Math.abs(netCritical - muniCritical);

  // Excellence Analysis (Fluency)
  const isMuniExcellent = muniFluent > netFluent;
  const fluentGap = Math.abs(muniFluent - netFluent);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full flex flex-col mb-[100px]">
      <div className="mb-6 mt-[40px]">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Comparativo de Proficiência</p>
        <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">
          Município vs. Rede
        </h3>
        <p className="text-sm text-gray-600">
          Análise comparativa da distribuição de níveis de leitura.
        </p>
      </div>

      {/* CHART */}
      <div className="flex-grow min-h-[300px] w-full mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 10 }} />
            
            {/* Rede (Gray Background) */}
            <Radar
              name="Média da Rede (7.34)"
              dataKey="Rede"
              stroke="#9ca3af"
              strokeWidth={2}
              fill="#e5e7eb"
              fillOpacity={0.5}
            />
            
            {/* Município (Blue) */}
            <Radar
              name="Município"
              dataKey="Município"
              stroke="#2563eb"
              strokeWidth={3}
              fill="#3b82f6"
              fillOpacity={0.1}
            />
            
            <Legend verticalAlign="bottom" height={36} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* DIFFERENTIAL RULER */}
      <div className="grid grid-cols-6 gap-2 border-t border-b border-gray-100 py-4 mb-6">
        {chartData.map((item) => {
          const diff = item.Município - item.Rede;
          const isInverted = ['N1', 'N2'].includes(item.subject);
          const isPositive = isInverted ? diff < 0 : diff > 0;
          const isNeutral = Math.abs(diff) < 0.1;
          
          let colorClass = 'text-gray-500';
          if (!isNeutral) {
            colorClass = isPositive ? 'text-emerald-600' : 'text-red-600';
          }

          return (
            <div key={item.subject} className="flex flex-col items-center justify-center">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{item.subject}</span>
              <div className={`flex items-center gap-1 text-xs font-bold ${colorClass}`}>
                {!isNeutral && (
                  <span>{isPositive ? '🟢' : '🔴'}</span>
                )}
                <span>{diff > 0 ? '+' : ''}{diff.toFixed(1)}%</span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* ANALYSIS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* N1+N2 Efficiency/Alert */}
        {isMuniEfficient ? (
           <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
             <div className="flex items-start gap-3">
               <ShieldCheck className="w-5 h-5 text-green-600 mt-0.5" />
               <div>
                 <h4 className="text-sm font-bold text-green-800 mb-1">Eficiência em Níveis Críticos</h4>
                 <p className="text-xs text-green-700 leading-relaxed mb-2">
                   O Município apresenta um índice de alunos em níveis iniciais (N1+N2) inferior à média da Rede, indicando maior controle sobre a alfabetização básica.
                 </p>
                 <p className="text-xs font-bold text-green-800 bg-green-100 px-2 py-1 rounded inline-block">
                   ADE: O Município performa {criticalDiff.toFixed(1)}% melhor que a Rede na retenção de alunos em níveis de vulnerabilidade (N1+N2).
                 </p>
               </div>
             </div>
           </div>
        ) : (
           <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
             <div className="flex items-start gap-3">
               <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
               <div>
                 <h4 className="text-sm font-bold text-red-800 mb-1">Atenção: Níveis Críticos Elevados</h4>
                 <p className="text-xs text-red-700 leading-relaxed">
                   O Município apresenta um índice de alunos em níveis críticos ({muniCritical.toFixed(1)}%) superior à média da Rede ({netCritical.toFixed(1)}%).
                 </p>
               </div>
             </div>
           </div>
        )}

        {/* Excellence Gap */}
        <div className={`border-l-4 p-4 rounded-r-lg ${isMuniExcellent ? 'bg-blue-50 border-blue-500' : 'bg-gray-50 border-gray-400'}`}>
           <div className="flex items-start gap-3">
             <TrendingUp className={`w-5 h-5 mt-0.5 ${isMuniExcellent ? 'text-blue-600' : 'text-gray-500'}`} />
             <div>
               <h4 className={`text-sm font-bold mb-1 ${isMuniExcellent ? 'text-blue-800' : 'text-gray-700'}`}>
                 Gap de Excelência (Fluência)
               </h4>
               <p className={`text-xs leading-relaxed ${isMuniExcellent ? 'text-blue-700' : 'text-gray-600'}`}>
                 {isMuniExcellent 
                   ? `O Município supera a Rede em ${fluentGap.toFixed(1)}% no nível de Fluência.`
                   : `O Município está ${fluentGap.toFixed(1)}% abaixo da Rede no nível de Fluência.`
                 }
               </p>
               <span className={`font-bold text-lg block mt-1 ${isMuniExcellent ? 'text-blue-900' : 'text-gray-800'}`}>
                 {isMuniExcellent ? '+' : '-'}{fluentGap.toFixed(1)}%
               </span>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default PerformanceChart;