import WeatherCard from './WeatherCard'

function LocationsSection({
  countries,
  savedCountries,
  generateWeather,
  handleRemoveCountry,
  weatherConditions,
  darkMode,
}) {
  return (
    <section>
      <h2
        className={`text-xl font-semibold mb-6 ${
          darkMode ? 'text-gray-200' : 'text-gray-800'
        }`}
      >
        Tus ubicaciones
      </h2>
      {savedCountries.length === 0 ? (
        <div className={`text-center py-12 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          <p className="text-lg">No hay países seleccionados</p>
          <p className="text-sm">Añade un país para ver el clima</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedCountries.map((code) => {
            const country = countries.find((c) => c.code === code)
            if (!country) return null
            const weather = generateWeather(code)
            return (
              <WeatherCard
                key={code}
                country={country}
                weather={weather}
                onRemove={() => handleRemoveCountry(code)}
                weatherConditions={weatherConditions}
                darkMode={darkMode}
              />
            )
          })}
        </div>
      )}
    </section>
  )
}

export default LocationsSection

