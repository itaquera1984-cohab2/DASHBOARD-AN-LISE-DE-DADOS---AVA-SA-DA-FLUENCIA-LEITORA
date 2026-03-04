import React from 'react';
import { FilterState } from '../types';

interface FiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const Filters: React.FC<FiltersProps> = ({ filters, setFilters }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">Avaliação</label>
        <select 
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
          value={filters.evaluation}
          onChange={(e) => setFilters(prev => ({ ...prev, evaluation: e.target.value }))}
        >
          <option>Avaliação de Fluência Leitora - Saída 2025</option>
          <option>Avaliação Diagnóstica - Entrada 2025</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">Ano Escolar</label>
        <select 
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
          value={filters.year}
          onChange={(e) => setFilters(prev => ({ ...prev, year: e.target.value }))}
        >
          <option>2º ano do Ensino Fundamental</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">Rede</label>
        <select 
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
          value={filters.network}
          onChange={(e) => setFilters(prev => ({ ...prev, network: e.target.value }))}
        >
          <option value="Municipal">Municipal</option>
          <option value="Regional">Regional</option>
          <option value="Todas">Todas</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;