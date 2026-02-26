import React, { useState, useRef, useEffect, memo } from 'react';
import type { ChatMessage } from '../types';
import { Role } from '../types';
// DataSourceInput - Commented out for webhook-only mode
// import DataSourceInput from './DataSourceInput';
import messagesConfig from '../config/messages.config';
import { jsPDF } from 'jspdf';
import * as htmlToImage from 'html-to-image';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  onStopGeneration: () => void; // New prop for stopping generation
  isLoading: boolean;
  isApiReady: boolean;
  fileData: string;
  sheetTitle: string | null;
  onSetFileData: (data: string) => void;
  onSetSheetData: (data: string, title: string) => void;
  isWebhookActive: boolean; // New prop for webhook active status
  theme: "light" | "dark"; // Add theme prop
}


interface HtmlContentProps {
  html: string;
  theme: 'light' | 'dark';
}

const HtmlContent: React.FC<HtmlContentProps> = memo(({ html, theme }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    // Efface le contenu précédent
    container.innerHTML = '';

    // Crée un fragment pour parser le HTML
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    const newContent = template.content.cloneNode(true) as DocumentFragment;

    // Récupère les scripts avant de les déplacer
    const scripts = Array.from(newContent.querySelectorAll('script'));

    // Ajoute le contenu au container
    container.appendChild(newContent);

    // Exécute les scripts de manière sécurisée
    scripts.forEach(originalScript => {
      const script = document.createElement('script');

      // Copie les attributs
      for (let i = 0; i < originalScript.attributes.length; i++) {
        const attr = originalScript.attributes[i];
        script.setAttribute(attr.name, attr.value);
      }

      // Gère le contenu du script
      if (originalScript.innerHTML) {
        // Utilise une IIFE pour éviter les conflits de portée
        const wrappedCode = `(function() {${originalScript.innerHTML}})();`;
        script.textContent = wrappedCode;
      }

      // Remplace le script original par le nouveau
      const parent = originalScript.parentNode;
      if (parent) {
        parent.replaceChild(script, originalScript);
      }
    });

    // ⚡️ ADAPTATION DES GRAPHIQUES CHART.JS AU THÈME
    setTimeout(() => {
      const canvasElements = container.querySelectorAll('canvas');
      canvasElements.forEach((canvas) => {
        try {
          // @ts-ignore - Chart.js est chargé globalement
          if (typeof Chart !== 'undefined' && Chart.getChart) {
            // @ts-ignore
            const chart = Chart.getChart(canvas);
            if (chart) {
              const textColor = theme === 'dark' ? '#F9FAFB' : '#1F2937';
              const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

              // Mise à jour des options du graphique
              if (chart.options.plugins?.legend?.labels) {
                chart.options.plugins.legend.labels.color = textColor;
              }
              if (chart.options.plugins?.title) {
                chart.options.plugins.title.color = textColor;
              }
              if (chart.options.scales) {
                Object.keys(chart.options.scales).forEach(scaleKey => {
                  const scale = chart.options.scales[scaleKey];
                  if (scale.ticks) {
                    scale.ticks.color = textColor;
                  }
                  if (scale.grid) {
                    scale.grid.color = gridColor;
                  }
                });
              }

              // Redessiner le graphique avec les nouvelles couleurs
              chart.update();
            }
          }
        } catch (error) {
          console.warn('Erreur lors de l\'adaptation du thème Chart.js:', error);
        }
      });
    }, 100);

    // ⚡️ FORÇAGE DU STYLE SELON LE THÈME (seulement pour les éléments sans classes Tailwind)
    const textColor = theme === 'light' ? '#1F2937' : '#F9FAFB';

    // Applique le style au conteneur principal
    container.style.color = textColor;
    container.style.backgroundColor = 'transparent';

    // Applique aux enfants SEULEMENT s'ils n'ont pas de classes de couleur Tailwind
    container.querySelectorAll('*:not(canvas)').forEach(el => {
      const element = el as HTMLElement;
      const classList = element.classList;

      // Vérifie si l'élément a des classes de couleur/fond Tailwind
      const hasTailwindColorClasses = Array.from(classList).some(className =>
        className.startsWith('text-') ||
        className.startsWith('bg-') ||
        className.startsWith('from-') ||
        className.startsWith('to-') ||
        className.startsWith('border-')
      );

      // N'applique les styles inline que si l'élément n'a pas de classes Tailwind de couleur
      if (!hasTailwindColorClasses) {
        element.style.color = textColor;
        element.style.backgroundColor = 'transparent';
      }
    });


  }, [html, theme]);

  // Détermine les classes de style selon le thème
  const proseClasses = theme === 'dark'
    ? 'prose-invert text-white'
    : 'prose-neutral text-gray-800 dark:text-gray-200';

  return (
    <div
      ref={contentRef}
      className={`prose prose-sm max-w-none ${proseClasses}`}
      style={{
        // Pour s'assurer que les fonds sont transparents
        backgroundColor: 'transparent',
        color: theme === 'dark' ? '#F9FAFB' : '#1F2937'
      }}
    />
  );
});


const ChatBubble: React.FC<{ message: ChatMessage; theme: "light" | "dark" }> = ({ message, theme }) => {
  const isUser = message.role === Role.USER;
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleDownloadPdf = async () => {
    const element = bubbleRef.current;
    if (!element) return;

    // Hide the download button before capture
    const downloadButton = element.querySelector('.download-pdf-button');
    if (downloadButton) {
      (downloadButton as HTMLElement).style.display = 'none';
    }

    try {
      // Convert HTML to PNG using html-to-image
      const dataUrl = await htmlToImage.toPng(element, {
        backgroundColor: isUser
          ? (theme === "dark" ? "#0891b2" : "#3b82f6")
          : (theme === "dark" ? "#1f2937" : "#ffffff"),
        pixelRatio: 2,  // High resolution
      });

      // Create image element to get dimensions
      const img = new Image();
      img.src = dataUrl;

      await new Promise((resolve) => {
        img.onload = resolve;
      });

      // Create PDF
      const pdf = new jsPDF({
        orientation: 'p',  // Portrait
        unit: 'px'         // Unit in pixels
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Calculate dimensions
      const imgWidth = img.width;
      const imgHeight = img.height;

      const ratio = imgWidth / pdfWidth;
      const scaledHeight = imgHeight / ratio;

      // Multi-page handling
      let position = 0;
      let heightLeft = scaledHeight;

      // First page
      pdf.addImage(dataUrl, 'PNG', 0, position, pdfWidth, scaledHeight);
      heightLeft -= pdfHeight;

      // Additional pages if needed
      while (heightLeft > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(dataUrl, 'PNG', 0, position, pdfWidth, scaledHeight);
        heightLeft -= pdfHeight;
      }

      // Generate filename with timestamp
      const now = new Date();
      const timestamp = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}_${now.getHours().toString().padStart(2, '0')}-${now.getMinutes().toString().padStart(2, '0')}-${now.getSeconds().toString().padStart(2, '0')}`;

      pdf.save(`data-analysis-${timestamp}.pdf`);

    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Erreur lors de la génération du PDF. Voir la console pour plus de détails.');
    } finally {
      // Show the button again
      if (downloadButton) {
        (downloadButton as HTMLElement).style.display = 'block';
      }
    }
  };


  const bubbleClasses = isUser
    ? (theme === "dark"
      ? "bg-gradient-to-br from-cyan-600 to-blue-600 text-white self-end rounded-br-sm shadow-lg shadow-cyan-500/20"
      : "bg-gradient-to-br from-blue-500 to-blue-600 text-white self-end rounded-br-sm shadow-lg shadow-blue-500/20")
    : (theme === "dark"
      ? "bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 text-gray-100 self-start rounded-bl-sm shadow-xl"
      : "bg-white border border-gray-200 text-gray-900 self-start rounded-bl-sm shadow-lg");
  const containerClasses = isUser ? "justify-end" : "justify-start";

  return (
    <div className={`w-full flex ${containerClasses} mb-6 animate-fadeIn`}>
      <div
        ref={bubbleRef}
        className={`relative max-w-[85%] sm:max-w-2xl lg:max-w-4xl px-5 py-4 rounded-3xl transition-all duration-300 hover:scale-[1.01] ${bubbleClasses}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {!isUser && isHovered && (
          <button
            onClick={handleDownloadPdf}
            className={`download-pdf-button absolute -top-3 -right-3 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg ${theme === "dark"
              ? "bg-gradient-to-br from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500"
              : "bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
              }`}
            aria-label="Download as PDF"
            title="Download as PDF"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        )}
        {isUser ? (
          <p className="break-words font-medium text-xs">{message.content}</p>
        ) : (
          <HtmlContent html={message.content} theme={theme} />
        )}
      </div>
    </div>
  );
};

// DataSourceModal - Commented out for webhook-only mode
/* const DataSourceModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    setFileData: (data: string) => void;
    setSheetData: (data: string, title: string) => void;
    sheetTitle: string | null;
    isWebhookActive: boolean; // New prop for webhook active status
    theme: "light" | "dark"; // Add theme prop
}> = ({ isOpen, onClose, setFileData, setSheetData, sheetTitle, isWebhookActive, theme }) => {
    if (!isOpen) return null;

    return (
        <div
            className={`fixed inset-0 ${theme === "dark" ? "bg-gray-900/80" : "bg-gray-200/80"} backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300`}
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div
                className={`rounded-2xl shadow-xl w-full max-w-lg border m-4 max-h-[90vh] overflow-y-auto ${theme === "dark" ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"}`}
                onClick={(e) => e.stopPropagation()}
            >
                <DataSourceInput
                    setFileData={setFileData}
                    setSheetData={setSheetData}
                    sheetTitle={sheetTitle}
                    isWebhookActive={isWebhookActive} // Pass isWebhookActive to DataSourceInput
                    theme={theme} // Pass theme to DataSourceInput
                />
            </div>
        </div>
    );
}; */


const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, onStopGeneration, isLoading, isApiReady, fileData, sheetTitle, onSetFileData, onSetSheetData, isWebhookActive, theme }) => {
  const [input, setInput] = useState("");
  const [isDataSourceModalOpen, setIsDataSourceModalOpen] = useState(false);
  const [loadingTime, setLoadingTime] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Timer for loading time
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isLoading) {
      // Reset timer when loading starts
      setLoadingTime(0);
      // Increment every second
      interval = setInterval(() => {
        setLoadingTime((prev) => prev + 1);
      }, 1000);
    } else {
      // Reset timer when loading stops
      setLoadingTime(0);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isLoading]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading && isApiReady) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  const isFormDisabled = isLoading || !isApiReady;
  const placeholderText = !isApiReady
    ? messagesConfig.chat.placeholders.apiNotConfigured
    : messagesConfig.chat.placeholders.default;

  return (
    <>
      <div className={`rounded-3xl shadow-2xl h-full flex flex-col overflow-hidden border transition-all duration-300 ${theme === "dark"
        ? "bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800 border-gray-700/50"
        : "bg-white border-gray-200"
        }`}>
        {/* Messages Area */}
        <div className="px-4 pt-6 sm:px-6 sm:pt-8 flex-grow overflow-y-auto custom-scrollbar">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center space-y-4 max-w-md">
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${theme === "dark"
                  ? "bg-gradient-to-br from-blue-600/20 to-blue-800/20"
                  : "bg-gradient-to-br from-blue-500/20 to-blue-700/20"
                  }`}>
                  <svg className={`w-10 h-10 ${theme === "dark" ? "text-blue-400" : "text-blue-600"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className={`text-sm font-bold text-transparent bg-clip-text ${theme === "dark"
                  ? "bg-gradient-to-r from-blue-400 to-blue-600"
                  : "bg-gradient-to-r from-blue-600 to-blue-800"
                  }`}>
                  Commencez une conversation
                </h3>
                <p className={`text-xs ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  Posez une question sur vos données ou uploadez un fichier pour commencer l'analyse
                </p>
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, index) => (
                <ChatBubble key={index} message={msg} theme={theme} />
              ))}
              {isLoading && (
                <div className="w-full flex justify-start mb-6 animate-fadeIn">
                  <div className={`px-6 py-4 rounded-3xl rounded-bl-sm shadow-xl border flex flex-col space-y-3 ${theme === "dark"
                    ? "bg-gray-800/80 backdrop-blur-sm border-gray-700/50"
                    : "bg-white border-gray-200"
                    }`}>
                    <div className="flex items-center space-x-3">
                      <div className="w-2.5 h-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                      <div className="w-2.5 h-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                      <div className="w-2.5 h-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse"></div>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <p className={`text-xs ${theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}>
                        {messagesConfig.chat.loading.analyzing}
                      </p>
                      <p className={`text-[10px] font-mono ${theme === "dark" ? "text-gray-500" : "text-gray-500"
                        }`}>
                        {Math.floor(loadingTime / 60)}:{(loadingTime % 60).toString().padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className={`p-4 sm:p-6 border-t backdrop-blur-sm ${theme === "dark"
          ? "border-gray-700/50 bg-gray-900/50"
          : "border-gray-200 bg-gray-50/50"
          }`}>
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            {/* Data source button - Commented out for webhook-only mode */}
            {/* <button
              type="button"
              onClick={() => setIsDataSourceModalOpen(true)}
              disabled={isFormDisabled}
              className={`flex-shrink-0 rounded-2xl p-3 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                theme === "dark"
                  ? "bg-gray-800 text-gray-400 hover:text-cyan-400 hover:bg-gray-700 focus:ring-cyan-500 focus:ring-offset-gray-900"
                  : "bg-gray-200 text-gray-600 hover:text-blue-600 hover:bg-gray-300 focus:ring-blue-500 focus:ring-offset-white"
              }`}
              aria-label="Joindre des données"
              title="Joindre des données"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button> */}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholderText}
              className={`flex-1 border rounded-2xl py-3.5 px-5 focus:ring-2 focus:outline-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${theme === "dark"
                ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500 focus:ring-cyan-500 focus:border-cyan-500"
                : "bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                }`}
              disabled={isFormDisabled}
            />
            {isLoading ? (
              // Stop button when loading
              <button
                type="button"
                onClick={onStopGeneration}
                className={`flex-shrink-0 rounded-2xl p-3 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-lg ${theme === "dark"
                  ? "bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white focus:ring-red-500 focus:ring-offset-gray-900 shadow-red-500/20"
                  : "bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white focus:ring-red-500 focus:ring-offset-white shadow-red-500/20"
                  }`}
                aria-label="Stop generation"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="6" width="12" height="12" rx="1" />
                </svg>
              </button>
            ) : (
              // Send button when not loading
              <button
                type="submit"
                disabled={isFormDisabled || !input.trim()}
                className={`flex-shrink-0 rounded-2xl p-3 transition-all duration-300 transform hover:scale-105 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-lg ${theme === "dark"
                  ? "bg-gradient-to-br from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white disabled:from-gray-700 disabled:to-gray-700 focus:ring-cyan-500 focus:ring-offset-gray-900 shadow-cyan-500/20"
                  : "bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white disabled:from-gray-400 disabled:to-gray-400 focus:ring-blue-500 focus:ring-offset-white shadow-blue-500/20"
                  }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            )}
          </form>
          {(fileData || sheetTitle) && (
            <div className={`text-[10px] pt-3 px-2 flex items-center gap-2 flex-wrap ${theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}>
              <span className="font-semibold">📎 Contexte:</span>
              {fileData && (
                <span className={`px-3 py-1 rounded-full font-medium ${theme === "dark"
                  ? "bg-cyan-600/20 text-cyan-400 border border-cyan-500/30"
                  : "bg-blue-100 text-blue-700 border border-blue-200"
                  }`}>
                  📄 Fichiers locaux
                </span>
              )}
              {sheetTitle && (
                <span className={`px-3 py-1 rounded-full truncate max-w-xs font-medium ${theme === "dark"
                  ? "bg-green-600/20 text-green-400 border border-green-500/30"
                  : "bg-green-100 text-green-700 border border-green-200"
                  }`}>
                  📊 {sheetTitle}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      {/* DataSourceModal - Commented out for webhook-only mode */}
      {/* <DataSourceModal
        isOpen={isDataSourceModalOpen}
        onClose={() => setIsDataSourceModalOpen(false)}
        setFileData={onSetFileData}
        setSheetData={onSetSheetData}
        sheetTitle={sheetTitle}
        isWebhookActive={isWebhookActive}
        theme={theme}
      /> */}
    </>
  );
};

export default ChatInterface;
