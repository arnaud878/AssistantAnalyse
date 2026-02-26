import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface AdminLoginModalProps {
  onClose: () => void;
  onLoginSuccess: () => void;
  theme: "light" | "dark";
}

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ onClose, onLoginSuccess, theme }) => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { loginWithAdmin } = useAuth();

  // Gestion de la connexion admin
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate a small delay for better UX
    setTimeout(() => {
      const success = loginWithAdmin(login, password);

      if (success) {
        onLoginSuccess();
      } else {
        setError('Identifiants incorrects. Veuillez réessayer.');
        setIsLoading(false);
      }
    }, 500);
  };



  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className={`absolute inset-0 ${
        theme === 'dark' 
          ? 'bg-gray-900/90' 
          : 'bg-gray-900/70'
      } backdrop-blur-md`} />

      {/* Modal */}
      <div 
        className={`relative w-full max-w-md rounded-3xl shadow-2xl border transition-all duration-300 transform ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-gray-700/50'
            : 'bg-gradient-to-br from-white via-gray-50 to-white border-gray-300/50'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`p-6 border-b ${
          theme === 'dark' ? 'border-gray-700/50' : 'border-gray-200/50'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-2xl ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20'
                  : 'bg-gradient-to-br from-blue-500/20 to-indigo-500/20'
              }`}>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-6 w-6 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                  }`}
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
                  />
                </svg>
              </div>
              <div>
                <h2 className={`text-sm font-bold text-transparent bg-clip-text ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-blue-400 to-blue-600'
                    : 'bg-gradient-to-r from-blue-600 to-blue-800'
                }`}>
                  Authentification Admin
                </h2>
                <p className={`text-xs ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Accès aux paramètres
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 ${
                theme === 'dark'
                  ? 'hover:bg-gray-700/50 text-gray-400 hover:text-gray-200'
                  : 'hover:bg-gray-200/50 text-gray-600 hover:text-gray-900'
              }`}
              aria-label="Fermer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Demo Notice */}
          <div className={`p-4 rounded-xl border ${
            theme === 'dark'
              ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-300'
              : 'bg-yellow-50 border-yellow-300 text-yellow-800'
          }`}>
            <div className="flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div className="text-xs">
                <p className="font-semibold mb-1">Mode Démo</p>
                <p className="text-[10px] opacity-90">
                  Ceci est une démo. Les indentifiants ne sont pas distribués.
                </p>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className={`p-4 rounded-xl border animate-fadeIn ${
              theme === 'dark'
                ? 'bg-red-500/10 border-red-500/30 text-red-300'
                : 'bg-red-50 border-red-300 text-red-800'
            }`}>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-xs font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Login Input */}
          <div>
            <label
              htmlFor="admin-login"
              className={`block text-xs font-bold mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              👤 Identifiant
            </label>
            <input
              type="text"
              id="admin-login"
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
                theme === 'dark'
                  ? 'bg-gray-900/50 border border-gray-700 text-gray-300 placeholder-gray-500 focus:ring-cyan-500/50 focus:border-cyan-500'
                  : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500/50 focus:border-blue-500'
              }`}
              placeholder="Entrez votre identifiant"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
              autoFocus
              disabled={isLoading}
            />
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="admin-password"
              className={`block text-xs font-bold mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              🔒 Mot de passe
            </label>
            <input
              type="password"
              id="admin-password"
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
                theme === 'dark'
                  ? 'bg-gray-900/50 border border-gray-700 text-gray-300 placeholder-gray-500 focus:ring-cyan-500/50 focus:border-cyan-500'
                  : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500/50 focus:border-blue-500'
              }`}
              placeholder="Entrez votre mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                theme === 'dark'
                  ? 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800 shadow-lg shadow-blue-500/30'
                  : 'bg-gradient-to-r from-blue-600 to-blue-800 text-white hover:from-blue-700 hover:to-blue-900 shadow-lg shadow-blue-600/30'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Connexion...
                </span>
              ) : (
                'Se connecter'
              )}
            </button>
          </div>


        </form>
      </div>
    </div>
  );
};

export default AdminLoginModal;

