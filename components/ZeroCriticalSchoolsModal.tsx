import React from 'react';
import { X, Medal, MapPin, TrendingUp, ShieldCheck } from 'lucide-react';
import { SCHOOLS_DB, calculateIFL } from './SchoolPerformance';
import { SchoolData } from '../types';

// Helper for sector (duplicated to avoid circular dependencies or complex refactors)
const SECTOR_MAPPING: Record<string, string[]> = {
  "SETOR 1": ["ANDRE FRANCO MONTORO", "ARANTES VASQUES", "DULCE PEDROSA", "GILDA PIORINI", "MARIA ZARA", "MOACYR DE ALMEIDA", "PAULO FREIRE"],
  "SETOR 4": ["MARIA APARECIDA CAMARGO", "AUGUSTO CESAR", "DONA MINICA", "FELIX ADIB", "MARIO ANTONIO BONOTTI", "ORLANDO PIRES"],
  "SETOR 5": ["ANGELO PAZ", "ELIAS BARGIS", "JOAO KOLENDA", "MADALENA", "REGINA CELIA", "VITO ARDITO"],
  "SETOR 7": ["ALEXANDRE MACHADO", "ARTHUR DE ANDRADE", "JOAO CESARIO", "MARIA HELENA", "RUTH AZEVEDO", "YVONE"],
  "SETOR 9": ["FRANCISCO DE ASSIS", "JOAQUIM PEREIRA", "LAURO VICENTE", "MARIO DE ASSIS", "RACHEL DE AGUIAR", "SEU JUQUINHA"],
  "SETOR 10": ["ABDIAS", "ISABEL DO CARMO", "JULIETA REALE", "ODETE", "PADRE ZEZINHO", "SERAFIM"]
};

const getSector = (name: string) => {
   for (const [sector, schools] of Object.entries(SECTOR_MAPPING)) {
    if (schools.some(s => name.toUpperCase().includes(s))) {
      return sector;
    }
  }
  return "NÃO IDENTIFICADO";
}

interface ZeroCriticalSchoolsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ZeroCriticalSchoolsModal: React.FC<ZeroCriticalSchoolsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const zeroCriticalSchools = SCHOOLS_DB.filter(school => (school.n1 + school.n2) === 0)
    .sort((a, b) => calculateIFL(b) - calculateIFL(a)); // Sort by IFL descending

  const simplifyName = (name: string) => {
    return name
      .replace(/ESCOLA MUNICIPAL/g, 'EM')
      .replace(/PROFESSORA/g, 'PROFA.')
      .replace(/PROFESSOR/g, 'PROF.');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-white rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2.5 rounded-xl shadow-sm">
              <Medal className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Escolas com Erradicação de N1+N2</h2>
              <p className="text-sm text-emerald-700 font-medium">Unidades com 0.0% de alunos em níveis críticos (Não Alfabetizados)</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 bg-slate-50/50">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 font-semibold">Unidade Escolar</th>
                  <th className="px-6 py-4 font-semibold text-center">Setor</th>
                  <th className="px-6 py-4 font-semibold text-center">IFL (Fluência)</th>
                  <th className="px-6 py-4 font-semibold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {zeroCriticalSchools.map((school, index) => (
                  <tr key={school.name} className="hover:bg-emerald-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-xs font-bold text-gray-500">
                          {index + 1}
                        </span>
                        <span className="font-medium text-gray-900">{simplifyName(school.name)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-medium">
                        <MapPin className="w-3 h-3" />
                        {getSector(school.name)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-1.5 text-blue-700 font-bold">
                        <TrendingUp className="w-4 h-4" />
                        {calculateIFL(school).toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 shadow-sm">
                        <ShieldCheck className="w-3 h-3" />
                        NÍVEL CRÍTICO ZERO
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 text-center text-xs text-gray-500">
            Total de {zeroCriticalSchools.length} escolas com erradicação completa de níveis N1 e N2.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZeroCriticalSchoolsModal;
