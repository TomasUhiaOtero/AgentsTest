function WeatherCard({ country, weather, onRemove, weatherConditions, darkMode }) {
  return (
    <div
      className={`rounded-xl shadow-lg p-6 w-full max-w-md transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3
            className={`text-2xl font-bold ${
              darkMode ? 'text-gray-100' : 'text-gray-800'
            }`}
          >
            {country.name}
          </h3>
          <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>{country.capital}</p>
        </div>
        <button
          onClick={onRemove}
          className={`transition-colors text-xl ${
            darkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-400 hover:text-red-500'
          }`}
        >
          ×
        </button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <span className="text-6xl">{weatherConditions[weather.current.condition].icon}</span>
        <div>
          <p
            className={`text-5xl font-bold ${
              darkMode ? 'text-gray-100' : 'text-gray-800'
            }`}
          >
            {weather.current.temp}°C
          </p>
          <p
            className={darkMode ? 'text-gray-300' : 'text-gray-600'}
          >
            {weatherConditions[weather.current.condition].desc}
          </p>
        </div>
      </div>

      <div
        className={`flex gap-4 mb-6 text-sm ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        <div className="flex items-center gap-1">
          <span>💧</span>
          <span>{weather.current.humidity}%</span>
        </div>
        <div className="flex items-center gap-1">
          <span>💨</span>
          <span>{weather.current.wind} km/h</span>
        </div>
      </div>

      <div className={`border-t pt-4 ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
        <h4
          className={`text-sm font-semibold mb-3 ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}
        >
          Pronóstico 5 días
        </h4>
        <div className="flex justify-between">
          {weather.forecast.map((day, i) => (
            <div key={i} className="text-center">
              <p className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {day.day}
              </p>
              <span className="text-2xl">{weatherConditions[day.condition].icon}</span>
              <p className="text-sm font-medium mt-1">
                <span className={darkMode ? 'text-gray-200' : 'text-gray-800'}>{day.high}°</span>
                <span className={darkMode ? 'text-gray-500' : 'text-gray-400'}> / {day.low}°</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WeatherCard

