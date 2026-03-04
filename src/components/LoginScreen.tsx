import React from 'react';
import { GoogleLogin, CredentialResponse } from '@react-oauth/google';
import { Lock } from 'lucide-react';

interface LoginScreenProps {
  onSuccess: (credentialResponse: CredentialResponse) => void;
  onError: () => void;
  error?: string | null;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSuccess, onError, error }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center border border-gray-100">
        <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="w-8 h-8 text-blue-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Acesso Restrito</h1>
        <p className="text-gray-500 mb-8">Gestão Pedagógica - SARESP 2025</p>
        
        <div className="flex justify-center mb-6">
          <GoogleLogin
            onSuccess={onSuccess}
            onError={onError}
            useOneTap
            shape="pill"
            theme="filled_blue"
            size="large"
            text="signin_with"
          />
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-2">
            {error}
          </div>
        )}
        
        <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-gray-400">
          <p>Apenas usuários autorizados.</p>
          <p>Entre em contato com o administrador em caso de dúvidas.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
