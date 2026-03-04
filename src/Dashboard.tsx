import React, { useState, useMemo } from 'react';
import { BarChart2, LayoutDashboard, School as SchoolIcon, Map, Medal } from 'lucide-react';
import Header from './components/Header';
import Filters from './components/Filters';
import ParticipationCard from './components/ParticipationCard';
import PerformanceChart from './components/PerformanceChart';
import MetricsTable from './components/MetricsTable';
import GeminiInsights from './components/GeminiInsights';
import CrossAnalysisModal from './components/CrossAnalysisModal';
import ZeroCriticalSchoolsModal from './components/ZeroCriticalSchoolsModal';
import SchoolPerformance from './components/SchoolPerformance';
import SectorAnalysis from './components/SectorAnalysis';
import { FilterState, ParticipationData, StudentProfile, MetricDetail } from './types';

// Hardcoded data based on the provided screenshots for the demo
const MOCK_PARTICIPATION: ParticipationData = {
  rate: 98,
  predicted: 1773,
  present: 1741,
  effective: 1737
};

// Data based on Prompt Request (Exact Municipal values)
const MOCK_MUNICIPAL_PROFILES: StudentProfile[] = [
  { name: 'Pré-leitor Total', count: 271, percentage: 15.6, color: '#a5f3fc', level: 0 },
  { name: 'Pré-leitor Nível 1', count: 14, percentage: 0.8, color: '#67e8f9', level: 1 },
  { name: 'Pré-leitor Nível 2', count: 26, percentage: 1.5, color: '#22d3ee', level: 2 },
  { name: 'Pré-leitor Nível 3', count: 34, percentage: 2.0, color: '#06b6d4', level: 3 },
  { name: 'Pré-leitor Nível 4', count: 197, percentage: 11.3, color: '#0891b2', level: 4 },
  { name: 'Leitor Iniciante', count: 758, percentage: 43.6, color: '#0ea5e9', level: 0 },
  { name: 'Leitor Fluente', count: 708, percentage: 40.8, color: '#2563eb', level: 0 },
];

// Data based on Prompt Request (Exact Regional values)
const MOCK_REGIONAL_PROFILES: StudentProfile[] = [
  { name: 'Pré-leitor Total', count: 541, percentage: 18.4, color: '#a5f3fc', level: 0 },
  { name: 'Pré-leitor Nível 1', count: 36, percentage: 1.2, color: '#67e8f9', level: 1 },
  { name: 'Pré-leitor Nível 2', count: 50, percentage: 1.7, color: '#22d3ee', level: 2 },
  { name: 'Pré-leitor Nível 3', count: 68, percentage: 2.3, color: '#06b6d4', level: 3 },
  { name: 'Pré-leitor Nível 4', count: 387, percentage: 13.1, color: '#0891b2', level: 4 },
  { name: 'Leitor Iniciante', count: 1280, percentage: 43.5, color: '#0ea5e9', level: 0 },
  { name: 'Leitor Fluente', count: 1122, percentage: 38.1, color: '#2563eb', level: 0 },
];

const MOCK_METRICS: MetricDetail[] = [
  {
    category: 'Palavras',
    label: 'Média de palavras com sílabas canônicas lidas corretamente',
    icon: 'book',
    preReader: 6,
    beginner: 18,
    fluent: 19,
    max: 20
  },
  {
    category: 'Palavras',
    label: 'Média de palavras lidas corretamente em um minuto',
    icon: 'clock',
    preReader: 7,
    beginner: 32,
    fluent: 54,
    max: 60
  },
  {
    category: 'Palavras Possivelmente Desconhecidas',
    label: 'Média de palavras possivelmente desconhecidas lidas corretamente',
    icon: 'target',
    preReader: 2,
    beginner: 14,
    fluent: 23,
    max: 40
  },
  {
    category: 'Texto',
    label: 'Média de palavras do texto lidas corretamente',
    icon: 'book',
    preReader: 'N/A',
    beginner: 45,
    fluent: 97
  },
  {
    category: 'Texto',
    label: 'Taxa de precisão obtida na leitura de palavras do texto',
    icon: 'target',
    preReader: 'N/A',
    beginner: 94,
    fluent: 98
  },
  {
    category: 'Texto',
    label: 'Taxa de compreensão obtida na leitura do texto',
    icon: 'lightbulb',
    preReader: 'N/A',
    beginner: 'N/A',
    fluent: 97
  }
];

const hccLogoBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAQAAAAAYLlVAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAAmJLR0QA/4ePzL8AAAAHdElNRQfmAgwXDjA1u/qRAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH4wMREw8y13j31QAAABl0RVh0Q29tbWVudABDcmVhdGVkIHdpdGggR0lNUFeBDhcAAAB/SURBVFjD7dCxDYAwDAXBp/uO/TfMQUJkSI4C6Z+6q/5Wd9Xf6q76W91Vf6u76m91Vf6u76m91V/2t7qq/1V31t7qr/lZ31d/qrvpb3VV/q7vqb3VX/a3uqr/VXfW3uqv+VnfV3+qu+lvdVX+ru+pvdVf9re6qv9Vd9be6q/5Wd9Xf6q76W90V1x0CgVz5jWMAAAAASUVORK5CYII=";

const Dashboard: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    evaluation: 'Avaliação de Fluência Leitora - Saída 2025',
    year: '2º ano do Ensino Fundamental',
    network: 'Municipal'
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'schools' | 'sectors'>('overview');
  const [isCrossAnalysisOpen, setIsCrossAnalysisOpen] = useState(false);
  const [isZeroCriticalOpen, setIsZeroCriticalOpen] = useState(false);

  const currentProfiles = useMemo(() => {
    if (filters.network === 'Regional') {
      return MOCK_REGIONAL_PROFILES;
    }
    if (filters.network === 'Todas') {
      return [
        { name: 'Pré-leitor Total', count: 79975, percentage: 24.1, color: '#a5f3fc' },
        { name: 'Leitor Iniciante', count: 139049, percentage: 41.9, color: '#0ea5e9' },
        { name: 'Leitor Fluente', count: 112726, percentage: 34.0, color: '#2563eb' },
      ];
    }
    return MOCK_MUNICIPAL_PROFILES;
  }, [filters.network]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full pb-32">
        <Filters filters={filters} setFilters={setFilters} />

        {/* Tab Navigation */}
        <div className="flex space-x-4 mb-6 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'overview' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Visão Geral
          </button>
          <button
            onClick={() => setActiveTab('schools')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'schools' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <SchoolIcon className="w-4 h-4" />
            Performance por Escola
          </button>
          <button
            onClick={() => setActiveTab('sectors')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'sectors' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Map className="w-4 h-4" />
            Análise por Setores
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="animate-in fade-in duration-300">
            <div className="flex justify-end mb-6 gap-3">
              <button
                onClick={() => setIsZeroCriticalOpen(true)}
                className="flex items-center gap-2 px-5 py-3 bg-emerald-600 text-white hover:bg-emerald-700 font-semibold rounded-lg shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                <Medal className="w-5 h-5" />
                Escolas com Nível Crítico Zero
              </button>
              <button
                onClick={() => setIsCrossAnalysisOpen(true)}
                className="flex items-center gap-2 px-5 py-3 bg-white text-blue-700 border border-blue-200 hover:bg-blue-50 hover:border-blue-300 font-semibold rounded-lg shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                <BarChart2 className="w-5 h-5" />
                Análise Cruzada: Município x Regional
              </button>
            </div>

            <GeminiInsights participation={MOCK_PARTICIPATION} profiles={currentProfiles} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
              {/* Participation Card - 4 Columns */}
              <div className="lg:col-span-4 h-full">
                <ParticipationCard data={MOCK_PARTICIPATION} />
              </div>

              {/* Performance Chart - 8 Columns */}
              <div className="lg:col-span-8 h-full">
                <PerformanceChart 
                  municipalData={MOCK_MUNICIPAL_PROFILES} 
                  networkData={MOCK_REGIONAL_PROFILES} 
                />
              </div>
            </div>

            {/* Detailed Metrics Table */}
            <div className="mb-8">
              <MetricsTable metrics={MOCK_METRICS} />
            </div>
          </div>
        )}
        
        {activeTab === 'schools' && <SchoolPerformance />}
        
        {activeTab === 'sectors' && <SectorAnalysis />}

      </main>

      <footer className="mt-12 py-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 bg-white">
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <span className="font-bold text-slate-700">hcc</span>
          <span className="hidden md:inline text-slate-300">|</span>
          <span className="text-sm font-medium">Aferição de Dados Educacionais - ADE</span>
        </div>
        <div className="opacity-80 hover:opacity-100 transition-opacity" title="HCC - Análise de Dados Educacionais">
          <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-slate-900">
            <text x="50" y="28" fontSize="32" fontWeight="900" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" style={{ letterSpacing: '-2px' }}>hcc</text>
            <line x1="5" y1="18" x2="95" y2="18" stroke="currentColor" strokeWidth="2"></line>
          </svg>
        </div>
      </footer>

      {/* Cross Analysis Modal */}
      <CrossAnalysisModal 
        isOpen={isCrossAnalysisOpen}
        onClose={() => setIsCrossAnalysisOpen(false)}
        municipalData={MOCK_MUNICIPAL_PROFILES}
        regionalData={MOCK_REGIONAL_PROFILES}
      />

      {/* Zero Critical Schools Modal */}
      <ZeroCriticalSchoolsModal 
        isOpen={isZeroCriticalOpen}
        onClose={() => setIsZeroCriticalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;