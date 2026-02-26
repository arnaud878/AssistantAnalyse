import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// Google OAuth - Commented out for webhook-only mode
// import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ChatInterface from './components/ChatInterface';
import HistorySidebar from './components/HistorySidebar';
import AdminSettingsModal from './components/AdminSettingsModal';
import AdminLoginModal from './components/AdminLoginModal';
import ThemeToggle from './components/ThemeToggle';
import UserProfile from './components/UserProfile';
import HelpPage from './pages/HelpPage';
import type { ChatMessage } from './types';
import { Role } from './types';
import { sendMessage, reformatWithGemini } from './services/geminiService';
import appConfig from './config/app.config';
import messagesConfig from './config/messages.config';
import { usePageTitle } from './hooks/usePageTitle';
import n8n from './services/n8n';
import { generateChatId } from './utils/generateChatId';

// New interface for a conversation
interface Conversation {
  id: string;
  chatId: string;
  title: string;
  messages: ChatMessage[];
  fileData: string;
  sheetData: string;
  sheetTitle: string | null;
  isLoading?: boolean; // Per-conversation loading state
}

const CHAT_HISTORY_KEY = 'gemini_data_analysis_chat_history';

// Main Chat Component
const MainChat: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  // Set page title dynamically from config
  usePageTitle(appConfig.pageTitle);

  const [conversations, setConversations] = useState<Record<string, Conversation>>({});
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isApiReady, setIsApiReady] = useState<boolean>(false);
  const [abortController, setAbortController] = useState<AbortController | null>(null);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState(() => localStorage.getItem('webhookUrl') || '');
  const [isWebhookActive, setIsWebhookActive] = useState(() => JSON.parse(localStorage.getItem('isWebhookActive') || 'false'));
  const [webhookHeaderName, setWebhookHeaderName] = useState(() => localStorage.getItem('webhookHeaderName') || '');
  const [webhookHeaderValue, setWebhookHeaderValue] = useState(() => localStorage.getItem('webhookHeaderValue') || '');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return appConfig.defaultTheme;
  });

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  // Handle settings button click
  const handleSettingsClick = () => {
    if (isAuthenticated) {
      setIsSettingsModalOpen(true);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  // Handle successful login
  const handleLoginSuccess = () => {
    setIsLoginModalOpen(false);
    setIsSettingsModalOpen(true);
  };

  const createNewChat = (): string => {
    const id = Date.now().toString();
    const chatId = generateChatId();
    const newConversation: Conversation = {
      id,
      chatId,
      title: 'Nouveau Chat',
      messages: [
        {
          role: Role.MODEL,
          content: generateWelcomeMessage(),
        },
      ],
      fileData: '',
      sheetData: '',
      sheetTitle: null,
    };
    setConversations(prev => ({ ...prev, [id]: newConversation }));
    return id;
  };

  useEffect(() => {
    // Check if either API key or webhook URL is configured
    const hasApiKey = !!import.meta.env.VITE_API_KEY;
    const hasWebhook = !!(import.meta.env.VITE_WEBHOOK_URL || n8n.DEFAULT_WEBHOOK_URL);

    if (hasApiKey || hasWebhook) {
      setIsApiReady(true);
      try {
        const savedHistory = localStorage.getItem(CHAT_HISTORY_KEY);
        const parsedHistory = savedHistory ? JSON.parse(savedHistory) : {};
        if (Object.keys(parsedHistory).length > 0) {
          // Migrate old conversations to include chatId if missing
          const migratedHistory = Object.keys(parsedHistory).reduce((acc, key) => {
            const conversation = parsedHistory[key];
            acc[key] = {
              ...conversation,
              chatId: conversation.chatId || generateChatId(), // Generate new chatId if missing
            };
            return acc;
          }, {} as Record<string, Conversation>);

          setConversations(migratedHistory);
          // Activate the most recent chat
          const mostRecentId = Object.keys(migratedHistory).sort((a, b) => parseInt(b) - parseInt(a))[0];
          setActiveChatId(mostRecentId);
        } else {
          const newId = createNewChat();
          setActiveChatId(newId);
        }
      } catch (error) {
        // Failed to load chat history - create new chat
        const newId = createNewChat();
        setActiveChatId(newId);
      }
    } else {
      setIsApiReady(false);
      setConversations({
        'no-api-key': {
          id: 'no-api-key',
          chatId: generateChatId(),
          title: 'Erreur de Configuration',
          messages: [{
            role: Role.MODEL,
            content: `
              <div class="bg-gradient-to-br from-red-900 via-gray-900 to-gray-900 p-6 rounded-2xl shadow-xl text-red-300 font-sans border border-red-800/50">
                <h2 class="text-base font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Configuration Requise</h2>
                <p class="text-sm text-red-200">Aucune configuration trouvée.</p>
                <p class="mt-2 text-sm">Cette application nécessite soit une clé API Gemini (VITE_API_KEY) soit une URL webhook n8n (VITE_WEBHOOK_URL) pour fonctionner. Veuillez contacter l'administrateur.</p>
              </div>
            `,
          }],
          fileData: '',
          sheetData: '',
          sheetTitle: null,
        }
      });
      setActiveChatId('no-api-key');
    }
  }, []);

  useEffect(() => {
    if (Object.keys(conversations).length > 0 && isApiReady) {
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(conversations));
    }
  }, [conversations, isApiReady]);

  // Update welcome messages when theme changes
  useEffect(() => {
    if (Object.keys(conversations).length === 0) return;

    setConversations(prevConversations => {
      const updatedConversations = { ...prevConversations };
      let hasChanges = false;

      Object.keys(updatedConversations).forEach(convId => {
        const conversation = updatedConversations[convId];

        // Check if the first message is a welcome/greeting message
        if (conversation.messages.length > 0 && conversation.messages[0].role === Role.MODEL) {
          const firstMessage = conversation.messages[0].content;

          // Check if it's a welcome message (contains "Bienvenue" or greeting patterns)
          const isWelcomeMessage = firstMessage.includes('👋 Bienvenue') ||
            firstMessage.includes('Suggestions :') ||
            firstMessage.includes('bg-gradient-to-br from-blue');

          if (isWelcomeMessage) {
            // Regenerate the welcome message with the current theme
            updatedConversations[convId] = {
              ...conversation,
              messages: [
                {
                  role: Role.MODEL,
                  content: generateWelcomeMessage(),
                },
                ...conversation.messages.slice(1), // Keep all other messages
              ],
            };
            hasChanges = true;
          }
        }
      });

      return hasChanges ? updatedConversations : prevConversations;
    });
  }, [theme]); // Re-run when theme changes

  const handleNewChat = () => {
    const newId = createNewChat();
    setActiveChatId(newId);
    setIsSidebarVisible(false); // Close sidebar on mobile after creating new chat
  };

  const handleSelectChat = (id: string) => {
    setActiveChatId(id);
    setIsSidebarVisible(false); // Close sidebar on mobile after selection
  };

  const handleDeleteChat = (id: string) => {
    // Use the functional update form to avoid stale state issues.
    setConversations(prevConversations => {
      const newConversations = { ...prevConversations };
      delete newConversations[id];

      // If the deleted chat was the active one, find a new one to activate.
      if (activeChatId === id) {
        const remainingIds = Object.keys(newConversations).sort((a, b) => parseInt(b) - parseInt(a));
        if (remainingIds.length > 0) {
          setActiveChatId(remainingIds[0]);
        } else {
          // If no chats are left, create a new one.
          const newId = Date.now().toString();
          const newChatId = generateChatId();
          newConversations[newId] = {
            id: newId,
            chatId: newChatId,
            title: 'Nouveau Chat',
            messages: [{ role: Role.MODEL, content: generateWelcomeMessage() }],
            fileData: '', sheetData: '', sheetTitle: null,
          };
          setActiveChatId(newId);
        }
      }
      return newConversations;
    });
  };

  const updateActiveConversation = (updater: (prev: Conversation) => Conversation) => {
    if (activeChatId) {
      setConversations(prev => ({
        ...prev,
        [activeChatId]: updater(prev[activeChatId])
      }));
    }
  };

  const handleSetFileData = (data: string) => {
    updateActiveConversation(conv => ({ ...conv, fileData: data }));
  };

  const handleSetSheetData = (data: string, title: string) => {
    updateActiveConversation(conv => ({ ...conv, sheetData: data, sheetTitle: title || null }));
  };

  // Function to check if message is a simple greeting
  const isSimpleGreeting = (message: string): boolean => {
    const normalizedMessage = message.toLowerCase().trim();

    // Remove punctuation for comparison
    const cleanMessage = normalizedMessage.replace(/[.,!?;:]/g, '');

    // Use greetings from config
    const greetings = messagesConfig.greetings.keywords;

    // Check if message is exactly a greeting or starts with a greeting followed by nothing else significant
    return greetings.some(greeting => {
      return cleanMessage === greeting ||
        cleanMessage === `${greeting} ` ||
        (cleanMessage.startsWith(`${greeting} `) && cleanMessage.split(' ').length <= 3);
    });
  };

  // Function to generate a friendly greeting response
  const generateGreetingResponse = (theme: "light" | "dark"): string => {
    // Use greeting responses from config
    const greetings = messagesConfig.greetings.responses;

    // Pick a random greeting
    const greeting = greetings[Math.floor(Math.random() * greetings.length)];

    const bgColor = theme === "dark" ? "bg-gradient-to-br from-blue-900/40 to-purple-900/40" : "bg-gradient-to-br from-blue-50 to-purple-50";
    const textColor = theme === "dark" ? "text-blue-100" : "text-blue-900";
    const titleColor = theme === "dark" ? "text-cyan-300" : "text-blue-600";
    const borderColor = theme === "dark" ? "border-blue-700/50" : "border-blue-200";
    const suggestionBg = theme === "dark" ? "bg-blue-800/50 hover:bg-blue-700/50" : "bg-blue-100 hover:bg-blue-200";
    const suggestionText = theme === "dark" ? "text-blue-200" : "text-blue-700";

    return `
      <div class="${bgColor} ${textColor} p-6 rounded-lg border ${borderColor}">
        <p class="font-bold text-lg mb-3 ${titleColor}">${greeting.title}</p>
        <p class="text-sm mb-4">${greeting.message}</p>
        <div class="mt-4">
          <p class="font-semibold mb-2 text-sm ${titleColor}">${messagesConfig.greetings.suggestionsLabel}</p>
          <div class="grid grid-cols-2 gap-2">
            ${greeting.suggestions.map(suggestion => `
              <div class="${suggestionBg} ${suggestionText} px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-default">
                ${suggestion}
              </div>
            `).join('')}
          </div>
        </div>
        <p class="text-xs mt-4 opacity-75">${messagesConfig.greetings.footer}</p>
      </div>
    `;
  };

  // Function to generate initial welcome message for new chat
  const generateWelcomeMessage = (): string => {
    const bgColor = theme === "dark" ? "bg-gradient-to-br from-blue-900/40 to-purple-900/40" : "bg-gradient-to-br from-blue-50 to-purple-50";
    const textColor = theme === "dark" ? "text-blue-100" : "text-blue-900";
    const titleColor = theme === "dark" ? "text-cyan-300" : "text-blue-600";
    const borderColor = theme === "dark" ? "border-blue-700/50" : "border-blue-200";
    const suggestionBg = theme === "dark" ? "bg-blue-800/50 hover:bg-blue-700/50" : "bg-blue-100 hover:bg-blue-200";
    const suggestionText = theme === "dark" ? "text-blue-200" : "text-blue-700";

    return `
      <div class="${bgColor} ${textColor} p-6 rounded-lg border ${borderColor}">
        <p class="font-bold text-lg mb-3 ${titleColor}">👋 Bienvenue !</p>
        <p class="text-sm mb-4">Je suis votre assistant d'analyse de données. Comment puis-je vous aider aujourd'hui ?</p>
        <div class="mt-4">
          <p class="font-semibold mb-2 text-sm ${titleColor}">Suggestions :</p>
          <div class="grid grid-cols-2 gap-2">
            <div class="${suggestionBg} ${suggestionText} px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-default">
              📊 Analyser des données
            </div>
            <div class="${suggestionBg} ${suggestionText} px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-default">
              💡 Poser une question
            </div>
            <div class="${suggestionBg} ${suggestionText} px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-default">
              🔍 Explorer des informations
            </div>
            <div class="${suggestionBg} ${suggestionText} px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-default">
              ❓ Voir l'aide
            </div>
          </div>
        </div>
        <p class="text-xs mt-4 opacity-75">💬 Posez-moi n'importe quelle question pour commencer !</p>
      </div>
    `;
  };

  // Function to stop generation
  const handleStopGeneration = useCallback(() => {
    if (abortController && activeChatId) {
      abortController.abort();
      setAbortController(null);
      // Set isLoading to false for the active conversation
      setConversations(prev => ({
        ...prev,
        [activeChatId]: { ...prev[activeChatId], isLoading: false }
      }));
    }
  }, [abortController, activeChatId]);

  const handleSendMessage = useCallback(async (message: string) => {
    if (!isApiReady || !activeChatId || !conversations[activeChatId]) return;

    // Capture the target chat ID at send time to ensure updates go to the correct conversation
    // even if the user navigates to a different conversation while waiting for response
    const targetChatId = activeChatId;
    const activeConv = conversations[targetChatId];

    // Helper function to update a specific conversation by ID
    const updateConversationById = (chatId: string, updater: (prev: Conversation) => Conversation) => {
      setConversations(prev => ({
        ...prev,
        [chatId]: updater(prev[chatId])
      }));
    };

    const userMessage: ChatMessage = { role: Role.USER, content: message };
    const updatedMessages = [...activeConv.messages, userMessage];

    const isFirstUserMessage = activeConv.messages.filter(m => m.role === Role.USER).length === 0;
    const newTitle = isFirstUserMessage ? message.substring(0, 40) + (message.length > 40 ? '...' : '') : activeConv.title;

    updateConversationById(targetChatId, conv => ({
      ...conv,
      messages: updatedMessages,
      title: newTitle,
      isLoading: true, // Set loading state for this specific conversation
    }));

    // Create new AbortController for this request
    const controller = new AbortController();
    setAbortController(controller);

    let dataContext = '';
    if (activeConv.fileData) {
      dataContext += `--- START OF FILE DATA ---\n${activeConv.fileData}\n--- END OF FILE DATA ---\n\n`;
    }
    if (activeConv.sheetData) {
      dataContext += `--- START OF GOOGLE SHEET DATA ---\n${activeConv.sheetData}\n--- END OF GOOGLE SHEET DATA ---\n\n`;
    }

    try {
      let responseContent: string;

      // Check if message is a simple greeting - respond directly without calling webhook or Gemini
      if (isSimpleGreeting(message)) {
        responseContent = generateGreetingResponse(theme);

        // Update conversation with greeting response
        updateConversationById(targetChatId, conv => ({
          ...conv,
          messages: [...updatedMessages, { role: Role.MODEL, content: responseContent }],
          isLoading: false // Clear loading state
        }));

        return; // Exit early, no need to call webhook or Gemini
      }

      // Determine which webhook URL to use: config file takes priority over settings
      const configWebhookUrl = import.meta.env.VITE_WEBHOOK_URL || n8n.DEFAULT_WEBHOOK_URL;
      const effectiveWebhookUrl = configWebhookUrl || webhookUrl;
      // If webhook is configured in .env, it's automatically active; otherwise check isWebhookActive
      const shouldUseWebhook = configWebhookUrl ? !!configWebhookUrl : (isWebhookActive && effectiveWebhookUrl);

      // if (shouldUseWebhook) {
      try {
        // Send message to n8n service
        const n8nResponse = await n8n.sendRequest({
          message,
          dataContext,
          history: []
        }, activeConv.chatId, user?.email);

        if (!n8nResponse || n8nResponse.trim() === '') {
          // n8n returned empty response
          const errorMsg = messagesConfig.webhookErrors.emptyResponse;
          responseContent = `
              <div class="${theme === "dark" ? "bg-blue-900/30 text-blue-200" : "bg-blue-50 text-blue-800"} p-6 rounded-lg border ${theme === "dark" ? "border-blue-700/50" : "border-blue-200"}">
                <p class="font-semibold text-sm mb-2">${errorMsg.icon} ${errorMsg.title}</p>
                <p class="mb-2 text-sm">${errorMsg.message}</p>
                <p class="text-xs ${theme === "dark" ? "text-blue-300" : "text-blue-600"}">${errorMsg.footer}</p>
              </div>
            `;
        } else {
          // Reformat n8n response using Gemini
          responseContent = n8nResponse
        }
      } catch (webhookError) {
        // Check if request was aborted
        if (webhookError instanceof Error && webhookError.name === 'AbortError') {
          // Webhook request was aborted by user
          return; // Exit without updating conversation
        }

        // Webhook request failed - network or connection error
        // Return polite error message for network/connection errors
        const errorMsg = messagesConfig.webhookErrors.connectionError;
        responseContent = `
            <div class="${theme === "dark" ? "bg-blue-900/30 text-blue-200" : "bg-blue-50 text-blue-800"} p-6 rounded-lg border ${theme === "dark" ? "border-blue-700/50" : "border-blue-200"}">
              <p class="font-semibold text-sm mb-2">${errorMsg.icon} ${errorMsg.title}</p>
              <p class="mb-2 text-sm">${errorMsg.message}</p>
              <p class="text-xs ${theme === "dark" ? "text-blue-300" : "text-blue-600"}">${errorMsg.footer}</p>
            </div>
          `;
      }
      // } else {
      //   // Send message to Gemini service
      //   responseContent = await sendMessage(message, dataContext, updatedMessages, theme);
      // }

      // No need to clean response if it's already formatted HTML
      updateConversationById(targetChatId, conv => ({
        ...conv,
        messages: [...updatedMessages, { role: Role.MODEL, content: responseContent }]
      }));
    } catch (error) {
      // Check if request was aborted
      if (error instanceof Error && error.name === 'AbortError') {
        // Request was aborted by user
        return; // Exit without updating conversation
      }

      // Error occurred during message processing
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      updateConversationById(targetChatId, conv => ({
        ...conv,
        messages: [...updatedMessages, {
          role: Role.MODEL, content: `
            <div class="bg-red-900/50 text-red-300 p-4 rounded-lg border border-red-700/50">
              <p class="font-bold">An Error Occurred</p>
              <p>${errorMessage}</p>
            </div>
          ` }]
      }));
    } finally {
      // Clear loading state for the target conversation
      updateConversationById(targetChatId, conv => ({
        ...conv,
        isLoading: false
      }));
      setAbortController(null); // Clean up abort controller
    }
  }, [activeChatId, conversations, isApiReady, isWebhookActive, webhookUrl]); // Add webhookUrl and isWebhookActive to dependencies

  const activeConversation = activeChatId ? conversations[activeChatId] : null;
  const historyForSidebar = Object.values(conversations)
    .sort((a: Conversation, b: Conversation) => parseInt(b.id) - parseInt(a.id))
    .map(({ id, chatId, title }) => ({ id, chatId, title }));

  return (
    <div className={`relative h-screen flex overflow-hidden transition-colors duration-300 ${theme === "dark"
      ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white"
      : "bg-gradient-to-br from-gray-50 via-white to-gray-50 text-gray-900"
      }`}>
      {/* Sidebar */}
      <div className={`fixed lg:relative inset-y-0 left-0 z-40 w-72 transition-transform duration-300 ease-in-out transform lg:translate-x-0 ${isSidebarVisible ? 'translate-x-0' : '-translate-x-full'}`}>
        {activeChatId && (
          <HistorySidebar
            conversations={historyForSidebar}
            activeChatId={activeChatId}
            onNewChat={handleNewChat}
            onSelectChat={handleSelectChat}
            onDeleteChat={handleDeleteChat}
            theme={theme}
          />
        )}
      </div>

      {/* Backdrop for Mobile Sidebar */}
      {isSidebarVisible && (
        <div onClick={() => setIsSidebarVisible(false)} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 lg:hidden animate-fadeIn" aria-hidden="true" />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex flex-col h-full p-3 sm:p-5 md:p-6 lg:p-8">
          <header className={`flex items-center justify-between mb-6 flex-shrink-0 p-5 rounded-3xl backdrop-blur-xl transition-all duration-300 border ${theme === 'dark'
            ? 'bg-gray-900/40 border-gray-700/30 shadow-2xl shadow-cyan-500/5'
            : 'bg-white/60 border-gray-200/50 shadow-2xl shadow-blue-500/5'
            }`}>
            {/* Left Section - Menu Button */}
            <button
              type="button"
              onClick={() => setIsSidebarVisible(true)}
              className={`p-3 rounded-2xl transition-all duration-300 transform hover:scale-105 lg:hidden ${theme === 'dark'
                ? 'hover:bg-gray-800/50 text-gray-400 hover:text-cyan-400'
                : 'hover:bg-blue-50 text-gray-600 hover:text-blue-600'
                }`}
              aria-label="Open menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Center Section - Title */}
            <div className='flex-1 text-center px-4'>
              <h1 className={`text-sm sm:text-base lg:text-lg font-bold tracking-tight text-transparent bg-clip-text animate-gradient ${theme === 'dark'
                ? `bg-gradient-to-r ${appConfig.branding.primaryColor.dark}`
                : `bg-gradient-to-r ${appConfig.branding.primaryColor.light}`
                }`}>
                {appConfig.name}
              </h1>
              <p className={`mt-1.5 text-[10px] sm:text-xs font-semibold flex items-center justify-center gap-2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                }`}>
                {appConfig.ui.showStatusIndicator && (
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                )}
                {appConfig.subtitle}
              </p>
            </div>

            {/* Right Section - User Profile, Theme Toggle, Help & Settings */}
            <div className="flex items-center gap-2">
              {/* User Profile (if authenticated) */}
              {isAuthenticated && <UserProfile theme={theme} />}

              <ThemeToggle theme={theme} toggleTheme={toggleTheme} className="w-11 h-11 sm:w-12 sm:h-12" />

              {/* Help Button */}
              <Link
                to="/help"
                className={`p-3 rounded-2xl transition-all duration-300 transform hover:scale-105 ${theme === 'dark'
                  ? 'hover:bg-gray-800/50 text-gray-400 hover:text-green-400'
                  : 'hover:bg-green-50 text-gray-500 hover:text-green-600'
                  }`}
                aria-label="Help"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </Link>

              {/* Settings Button */}
              <button
                type="button"
                onClick={handleSettingsClick}
                className={`p-3 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:rotate-90 ${theme === 'dark'
                  ? 'hover:bg-gray-800/50 text-gray-400 hover:text-blue-400'
                  : 'hover:bg-blue-50 text-gray-500 hover:text-blue-600'
                  }`}
                aria-label="Open settings"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </header>
          <main className="flex-1 min-h-0">
            {activeConversation ? (
              <ChatInterface
                key={activeChatId}
                messages={activeConversation.messages}
                onSendMessage={handleSendMessage}
                onStopGeneration={handleStopGeneration}
                isLoading={activeConversation.isLoading || false}
                isApiReady={isApiReady}
                fileData={activeConversation.fileData}
                sheetTitle={activeConversation.sheetTitle}
                onSetFileData={handleSetFileData}
                onSetSheetData={handleSetSheetData}
                isWebhookActive={isWebhookActive} // Pass isWebhookActive to ChatInterface
                theme={theme} // Pass theme to ChatInterface
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-gray-500">Sélectionnez un chat ou démarrez une nouvelle conversation.</p>
              </div>
            )}
          </main>
        </div>
      </div>
      {/* Admin Login Modal */}
      {isLoginModalOpen && (
        <AdminLoginModal
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
          theme={theme}
        />
      )}

      {/* Admin Settings Modal */}
      {isSettingsModalOpen && (
        <AdminSettingsModal
          onClose={() => setIsSettingsModalOpen(false)}
          webhookUrl={webhookUrl}
          setWebhookUrl={setWebhookUrl}
          isWebhookActive={isWebhookActive}
          setIsWebhookActive={setIsWebhookActive}
          webhookHeaderName={webhookHeaderName}
          setWebhookHeaderName={setWebhookHeaderName}
          webhookHeaderValue={webhookHeaderValue}
          setWebhookHeaderValue={setWebhookHeaderValue}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}
    </div>
  );
};

// Theme wrapper component
const ThemeWrapper: React.FC<{ children: (theme: 'light' | 'dark') => React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return appConfig.defaultTheme;
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  return <>{children(theme)}</>;
};

// App Content with routing
const AppContent: React.FC = () => {
  return (
    <ThemeWrapper>
      {(theme) => (
        <Routes>
          <Route path="/" element={<MainChat />} />
          <Route path="/help" element={<HelpPage theme={theme} />} />
        </Routes>
      )}
    </ThemeWrapper>
  );
};

// App wrapper with providers
const App: React.FC = () => {
  // Google OAuth - Commented out for webhook-only mode
  // const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  // If Google Client ID is not configured, show a warning but still allow the app to work
  // if (!googleClientId) {
  //   console.warn(messagesConfig.console.googleOAuthNotConfigured);
  // }

  return (
    // Google OAuth Provider - Commented out for webhook-only mode
    // <GoogleOAuthProvider clientId={googleClientId || ''}>
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
    // </GoogleOAuthProvider>
  );
};

export default App;
