import React from 'react';
import { BRASAO_BASE64 } from '../src/assets/brasao';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex flex-col justify-center">
          <h1 className="text-lg font-bold text-gray-900 leading-tight">SECRETARIA MUNICIPAL DE EDUCAÇÃO</h1>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Pindamonhangaba - SP</p>
        </div>
        
        <div className="flex items-center">
          <img 
            src={BRASAO_BASE64}
            alt="Brasão Pindamonhangaba" 
            className="h-16 w-auto object-contain" 
          />
        </div>
      </div>
    </header>
  );
};

export default Header;