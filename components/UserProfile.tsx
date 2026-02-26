import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface UserProfileProps {
  theme: 'light' | 'dark';
}

const UserProfile: React.FC<UserProfileProps> = ({ theme }) => {
  const { user, authType, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  if (!user) return null;

  return (
    <div className="relative">
      {/* User Avatar Button */}
      <button
        onClick={() => setShowMenu(!showMenu)}
        className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 ${
          theme === 'dark'
            ? 'bg-gray-800/50 hover:bg-gray-800 border border-gray-700'
            : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-sm'
        }`}
      >
        {/* Avatar */}
        <div className="relative">
          {user.picture ? (
            <img
              src={user.picture}
              alt={user.name}
              className="w-10 h-10 rounded-full border-2 border-blue-500"
            />
          ) : (
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-blue-500 to-blue-700'
                : 'bg-gradient-to-br from-blue-600 to-blue-800'
            }`}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
          
          {/* Auth Type Badge */}
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs ${
            authType === 'google'
              ? 'bg-white border-2 border-blue-500'
              : 'bg-gray-700 border-2 border-blue-500'
          }`}>
            {authType === 'google' ? '🔵' : '🔐'}
          </div>
        </div>

        {/* User Info */}
        <div className="text-left hidden sm:block">
          <p className={`text-xs font-bold ${
            theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
          }`}>
            {user.name}
          </p>
          <p className={`text-[10px] ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {authType === 'google' ? 'Google' : 'Admin'}
          </p>
        </div>

        {/* Dropdown Arrow */}
        <svg
          className={`w-4 h-4 transition-transform duration-300 ${
            showMenu ? 'rotate-180' : ''
          } ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {showMenu && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowMenu(false)}
          />

          {/* Menu */}
          <div className={`absolute right-0 mt-2 w-72 rounded-2xl shadow-2xl z-50 overflow-hidden animate-fadeIn ${
            theme === 'dark'
              ? 'bg-gray-800 border border-gray-700'
              : 'bg-white border border-gray-200'
          }`}>
            {/* User Info Section */}
            <div className={`p-4 border-b ${
              theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <div className="flex items-center gap-3">
                {user.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-12 h-12 rounded-full border-2 border-blue-500"
                  />
                ) : (
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    theme === 'dark'
                      ? 'bg-gradient-to-br from-blue-500 to-blue-700'
                      : 'bg-gradient-to-br from-blue-600 to-blue-800'
                  }`}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="flex-1">
                  <p className={`font-bold text-xs ${
                    theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                  }`}>
                    {user.name}
                  </p>
                  <p className={`text-xs ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {user.email}
                  </p>
                  <div className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                    authType === 'google'
                      ? theme === 'dark'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-blue-100 text-blue-700'
                      : theme === 'dark'
                        ? 'bg-gray-700 text-gray-300'
                        : 'bg-gray-200 text-gray-700'
                  }`}>
                    {authType === 'google' ? '🔵 Google' : '🔐 Admin'}
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-2">
              {/* Logout Button */}
              <button
                onClick={() => {
                  logout();
                  setShowMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  theme === 'dark'
                    ? 'hover:bg-red-500/10 text-red-400 hover:text-red-300'
                    : 'hover:bg-red-50 text-red-600 hover:text-red-700'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="font-medium">Se déconnecter</span>
              </button>
            </div>

            {/* Footer */}
            <div className={`px-4 py-3 text-[10px] text-center border-t ${
              theme === 'dark'
                ? 'border-gray-700 text-gray-500'
                : 'border-gray-200 text-gray-500'
            }`}>
              Session active • Expire dans 1h
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UserProfile;

