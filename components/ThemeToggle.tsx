import React from 'react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme, className = '' }) => {
  return (
    <button
      onClick={toggleTheme}
      className={`relative inline-flex items-center justify-center w-14 h-14 rounded-full transition-all duration-500 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-offset-2 ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 focus:ring-purple-500 focus:ring-offset-gray-900'
          : 'bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-400 focus:ring-orange-400 focus:ring-offset-gray-100'
      } shadow-lg ${className}`}
      aria-label={`Basculer vers le thème ${theme === 'dark' ? 'clair' : 'sombre'}`}
      title={`Basculer vers le thème ${theme === 'dark' ? 'clair' : 'sombre'}`}
    >
      {/* Sun Icon */}
      <svg
        className={`absolute w-6 h-6 text-white transition-all duration-500 ${
          theme === 'dark' ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
          clipRule="evenodd"
        />
      </svg>

      {/* Moon Icon */}
      <svg
        className={`absolute w-6 h-6 text-white transition-all duration-500 ${
          theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
      </svg>

      {/* Animated Ring */}
      <span
        className={`absolute inset-0 rounded-full transition-all duration-500 ${
          theme === 'dark'
            ? 'ring-2 ring-purple-400 ring-opacity-50 animate-pulse'
            : 'ring-2 ring-orange-300 ring-opacity-50 animate-pulse'
        }`}
      />
    </button>
  );
};

export default ThemeToggle;

