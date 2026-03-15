function Header({ darkMode, onToggleDarkMode }) {
  return (
    <header
      className={`shadow-sm sticky top-0 z-10 transition-colors ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1
            className={`text-3xl font-bold ${
              darkMode ? 'text-blue-400' : 'text-blue-600'
            }`}
          >
            🌤️ Clima Global
          </h1>
          <p
            className={darkMode ? 'text-gray-300' : 'text-gray-600'}
          >
            Previsiones meteorológicas de todo el mundo
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleDarkMode}
          className={`p-2 rounded-lg transition-colors ${
            darkMode
              ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-label={darkMode ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}

export default Header

