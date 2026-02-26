import React, { useState, useEffect } from 'react';

interface AdminSettingsModalProps {
  onClose: () => void;
  webhookUrl: string;
  setWebhookUrl: (url: string) => void;
  isWebhookActive: boolean;
  setIsWebhookActive: (active: boolean) => void;
  webhookHeaderName: string;
  setWebhookHeaderName: (name: string) => void;
  webhookHeaderValue: string;
  setWebhookHeaderValue: (value: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const AdminSettingsModal: React.FC<AdminSettingsModalProps> = ({
  onClose,
  webhookUrl,
  setWebhookUrl,
  isWebhookActive,
  setIsWebhookActive,
  webhookHeaderName,
  setWebhookHeaderName,
  webhookHeaderValue,
  setWebhookHeaderValue,
  theme,
  toggleTheme,
}) => {
  const [localWebhookUrl, setLocalWebhookUrl] = useState(webhookUrl);
  const [localIsWebhookActive, setLocalIsWebhookActive] = useState(isWebhookActive);
  const [localWebhookHeaderName, setLocalWebhookHeaderName] = useState(webhookHeaderName);
  const [localWebhookHeaderValue, setLocalWebhookHeaderValue] = useState(webhookHeaderValue);

  useEffect(() => {
    setLocalWebhookUrl(webhookUrl);
    setLocalIsWebhookActive(isWebhookActive);
    setLocalWebhookHeaderName(webhookHeaderName);
    setLocalWebhookHeaderValue(webhookHeaderValue);
  }, [webhookUrl, isWebhookActive, webhookHeaderName, webhookHeaderValue]);

  const handleSave = () => {
    setWebhookUrl(localWebhookUrl);
    setIsWebhookActive(localIsWebhookActive);
    setWebhookHeaderName(localWebhookHeaderName);
    setWebhookHeaderValue(localWebhookHeaderValue);
    localStorage.setItem("webhookUrl", localWebhookUrl);
    localStorage.setItem("isWebhookActive", JSON.stringify(localIsWebhookActive));
    localStorage.setItem("webhookHeaderName", localWebhookHeaderName);
    localStorage.setItem("webhookHeaderValue", localWebhookHeaderValue);
    onClose();
    if (localIsWebhookActive) {
      alert("Webhook activé avec succès !"); // Simple alert for now
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div
        className={`relative p-8 rounded-3xl shadow-2xl w-full max-w-md transform transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 border border-gray-700'
            : 'bg-gradient-to-br from-white via-blue-50 to-white border border-gray-200'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${
            theme === 'dark'
              ? 'hover:bg-gray-700 text-gray-400 hover:text-white'
              : 'hover:bg-gray-200 text-gray-500 hover:text-gray-900'
          }`}
          aria-label="Fermer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Title */}
        <h2 className={`text-base font-bold mb-6 text-transparent bg-clip-text ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-blue-400 to-blue-600'
            : 'bg-gradient-to-r from-blue-600 to-blue-800'
        }`}>
          ⚙️ Paramètres
        </h2>

        {/* Webhook URL Input */}
        <div className="mb-6">
          <label
            htmlFor="webhook-url"
            className={`block text-xs font-bold mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            🔗 URL du Webhook
          </label>
          <input
            type="url"
            id="webhook-url"
            className={`w-full py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
              theme === 'dark'
                ? 'bg-gray-900/50 border border-gray-700 text-gray-300 placeholder-gray-500 focus:ring-blue-500/50 focus:border-blue-500'
                : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500/50 focus:border-blue-500'
            }`}
            placeholder="https://your-webhook-endpoint.com"
            value={localWebhookUrl}
            onChange={(e) => setLocalWebhookUrl(e.target.value)}
            aria-label="URL du Webhook"
            title="URL du Webhook"
          />
          {import.meta.env.VITE_WEBHOOK_URL && (
            <p className={`mt-2 text-[10px] ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              ℹ️ Note : Un webhook est configuré dans le fichier .env et sera utilisé en priorité
            </p>
          )}
        </div>

        {/* Webhook Custom Headers (Optional) */}
        <div className="mb-4">
          <label
            htmlFor="webhook-header-name"
            className={`block text-xs font-bold mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            🔐 Header Personnalisé (Optionnel)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              id="webhook-header-name"
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
                theme === 'dark'
                  ? 'bg-gray-900/50 border border-gray-700 text-gray-300 placeholder-gray-500 focus:ring-blue-500/50 focus:border-blue-500'
                  : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500/50 focus:border-blue-500'
              }`}
              placeholder="Nom (ex: X-API-Config)"
              value={localWebhookHeaderName}
              onChange={(e) => setLocalWebhookHeaderName(e.target.value)}
              aria-label="Nom du Header"
              title="Nom du Header"
            />
            <input
              type="text"
              id="webhook-header-value"
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
                theme === 'dark'
                  ? 'bg-gray-900/50 border border-gray-700 text-gray-300 placeholder-gray-500 focus:ring-blue-500/50 focus:border-blue-500'
                  : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500/50 focus:border-blue-500'
              }`}
              placeholder="Valeur (ex: uuid)"
              value={localWebhookHeaderValue}
              onChange={(e) => setLocalWebhookHeaderValue(e.target.value)}
              aria-label="Valeur du Header"
              title="Valeur du Header"
            />
          </div>
          {(import.meta.env.VITE_WEBHOOK_HEADER_NAME || import.meta.env.VITE_WEBHOOK_HEADER_VALUE) && (
            <p className={`mt-2 text-[10px] ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              ℹ️ Note : Un header personnalisé est configuré dans le fichier .env et sera utilisé en priorité
            </p>
          )}
        </div>

        {/* Webhook Toggle */}
        <div className={`flex items-center justify-between p-4 rounded-xl mb-4 ${
          theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-50'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-xl">🔌</span>
            <span className={`text-xs font-bold ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Activer le Webhook
            </span>
          </div>
          <label htmlFor="webhook-toggle" className="flex items-center cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                id="webhook-toggle"
                className="sr-only"
                checked={localIsWebhookActive}
                onChange={(e) => setLocalIsWebhookActive(e.target.checked)}
                aria-label="Activer/Désactiver le Webhook"
                title="Activer/Désactiver le Webhook"
              />
              <div className={`block w-14 h-8 rounded-full transition-all duration-300 ${
                localIsWebhookActive
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                  : theme === 'dark' ? 'bg-gray-700' : 'bg-gray-300'
              }`}></div>
              <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full shadow-lg transition-all duration-300 ${
                localIsWebhookActive ? 'translate-x-6' : ''
              }`}></div>
            </div>
          </label>
        </div>

        {/* Theme Toggle */}
        <div className={`flex items-center justify-between p-4 rounded-xl mb-6 ${
          theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-50'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-xl">{theme === 'dark' ? '🌙' : '☀️'}</span>
            <span className={`text-xs font-bold ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Thème {theme === 'dark' ? 'Sombre' : 'Clair'}
            </span>
          </div>
          <label htmlFor="theme-toggle" className="flex items-center cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                id="theme-toggle"
                className="sr-only"
                checked={theme === 'dark'}
                onChange={toggleTheme}
                aria-label="Basculer le thème clair/sombre"
                title="Basculer le thème clair/sombre"
              />
              <div className={`block w-14 h-8 rounded-full transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                  : 'bg-gradient-to-r from-amber-400 to-orange-400'
              }`}></div>
              <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full shadow-lg transition-all duration-300 ${
                theme === 'dark' ? 'translate-x-6' : ''
              }`}></div>
            </div>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8">
          <button
            type="button"
            onClick={onClose}
            className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${
              theme === 'dark'
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleSave}
            className={`flex-1 py-3 px-6 rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-105 shadow-lg ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-blue-500/30'
                : 'bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 shadow-blue-600/30'
            }`}
          >
            💾 Sauvegarder
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettingsModal;
