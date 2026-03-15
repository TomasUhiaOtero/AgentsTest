function CountrySelector({
  countries,
  savedCountries,
  selectedCountry,
  onSelectedCountryChange,
  onAddCountry,
  darkMode,
}) {
  return (
    <section className="mb-12 flex justify-center">
      <div
        className={`rounded-xl shadow-md p-6 w-full max-w-2xl ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        }`}
      >
        <label
          className={`block text-sm font-medium mb-2 ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}
        >
          Añadir país
        </label>
        <div className="flex gap-2">
          <select
            value={selectedCountry}
            onChange={(e) => onSelectedCountryChange(e.target.value)}
            className={`flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              darkMode
                ? 'border-gray-600 bg-gray-700 text-gray-100'
                : 'border-gray-300 bg-white text-gray-900'
            }`}
          >
            <option value="">Selecciona un país...</option>
            {countries
              .filter((c) => !savedCountries.includes(c.code))
              .map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.capital})
                </option>
              ))}
          </select>
          <button
            onClick={onAddCountry}
            disabled={!selectedCountry}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Añadir
          </button>
        </div>
      </div>
    </section>
  )
}

export default CountrySelector

