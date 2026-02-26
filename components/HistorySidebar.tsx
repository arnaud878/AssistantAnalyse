import React from 'react';

interface ConversationSummary {
  id: string;
  chatId: string;
  title: string;
}

interface HistorySidebarProps {
  conversations: ConversationSummary[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  theme?: 'light' | 'dark';
}

const HistorySidebar: React.FC<HistorySidebarProps> = ({
  conversations,
  activeChatId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  theme = 'dark'
}) => {
  return (
    <div className={`h-full flex flex-col p-5 border-r transition-all duration-300 ${theme === 'dark'
      ? 'bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 border-gray-800/50'
      : 'bg-gradient-to-b from-white via-gray-50 to-white border-gray-200'
      }`}>
      {/* New Chat Button */}
      <button
        type="button"
        onClick={onNewChat}
        className={`w-full rounded-2xl py-3.5 px-5 mb-6 transition-all duration-300 flex items-center justify-center font-bold text-xs shadow-xl transform hover:scale-105 hover:shadow-2xl ${theme === 'dark'
          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-500/20'
          : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-blue-500/20'
          }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Nouveau Chat
      </button>

      {/* Conversations List */}
      <div className="flex-grow overflow-y-auto space-y-2.5 custom-scrollbar pr-1">
        {conversations.length === 0 ? (
          <div className={`text-center py-12 px-4 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
            }`}>
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${theme === 'dark'
              ? 'bg-gray-800/50 border border-gray-700/50'
              : 'bg-gray-100 border border-gray-200'
              }`}>
              <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="text-xs font-medium">Aucune conversation</p>
            <p className="text-[10px] mt-1 opacity-70">Créez-en une nouvelle</p>
          </div>
        ) : (
          conversations.map((conv, index) => (
            <div
              key={conv.id}
              onClick={() => onSelectChat(conv.id)}
              className={`group flex items-center justify-between p-3.5 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] animate-slideInLeft ${activeChatId === conv.id
                ? theme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                  : 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/40 shadow-lg shadow-blue-500/10'
                : theme === 'dark'
                  ? 'hover:bg-gray-800/60 border border-gray-800/50 hover:border-gray-700/50'
                  : 'hover:bg-gray-100 border border-transparent hover:border-gray-200'
                }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${activeChatId === conv.id
                  ? theme === 'dark'
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'bg-blue-500/20 text-blue-600'
                  : theme === 'dark'
                    ? 'bg-gray-800/50 text-gray-500'
                    : 'bg-gray-200 text-gray-500'
                  }`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`truncate text-xs font-semibold ${activeChatId === conv.id
                    ? theme === 'dark' ? 'text-cyan-300' : 'text-blue-700'
                    : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    {conv.title}
                  </p>
                  <p className={`truncate mt-1 text-[9px] font-mono ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
                    }`} title={`Chat ID: ${conv.chatId}`}>
                    {conv.chatId}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(conv.id);
                }}
                className={`opacity-0 group-hover:opacity-100 transition-all duration-300 ml-2 flex-shrink-0 p-2 rounded-xl transform hover:scale-110 ${theme === 'dark'
                  ? 'text-gray-600 hover:text-red-400 hover:bg-red-400/10'
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-500/10'
                  }`}
                aria-label="Delete chat"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistorySidebar;
