import React, { useState, useEffect, Suspense } from 'react';
import { GoogleOAuthProvider, CredentialResponse } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import LoginScreen from './components/LoginScreen';
import { Loader2 } from 'lucide-react';

// Lazy load the Dashboard to prevent data loading before auth
const Dashboard = React.lazy(() => import('./Dashboard'));

// --- CONFIGURATION ---
// Replace with your actual Google Client ID
// In a real app, use import.meta.env.VITE_GOOGLE_CLIENT_ID
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID_HERE";

// Whitelist of authorized emails
const ALLOWED_EMAILS = [
  'dados.educacionais@pindamonhangaba.sp.gov.br',
  'coordenador@gmail.com',
  'diretor@escola.com',
  'admin@hcc.com'
];

interface User {
  email: string;
  name: string;
  picture: string;
}

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for persisted session on mount
  useEffect(() => {
    const storedUser = sessionStorage.getItem('auth_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (e) {
        console.error("Failed to parse stored user", e);
        sessionStorage.removeItem('auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLoginSuccess = (credentialResponse: CredentialResponse) => {
    setError(null);
    if (credentialResponse.credential) {
      try {
        const decoded: any = jwtDecode(credentialResponse.credential);
        const email = decoded.email;

        // Whitelist Check
        if (ALLOWED_EMAILS.includes(email)) {
          const userData = {
            email: email,
            name: decoded.name,
            picture: decoded.picture
          };
          
          setUser(userData);
          setIsAuthenticated(true);
          sessionStorage.setItem('auth_user', JSON.stringify(userData));
        } else {
          setError(`Acesso negado para o e-mail: ${email}. Contate o administrador.`);
          console.warn(`Unauthorized access attempt: ${email}`);
        }
      } catch (err) {
        console.error("Login Error:", err);
        setError("Falha ao processar credenciais. Tente novamente.");
      }
    }
  };

  const handleLoginError = () => {
    setError("Falha na autenticação com Google. Tente novamente.");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <LoginScreen 
          onSuccess={handleLoginSuccess} 
          onError={handleLoginError} 
          error={error}
        />
      </GoogleOAuthProvider>
    );
  }

  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Carregando Dashboard...</p>
        </div>
      </div>
    }>
      <Dashboard />
    </Suspense>
  );
};

export default App;
