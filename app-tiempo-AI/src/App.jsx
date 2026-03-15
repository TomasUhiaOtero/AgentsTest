import { useState, useEffect } from 'react'
import Header from './componentes/Header'
import CountrySelector from './componentes/CountrySelector'
import LocationsSection from './componentes/LocationsSection'
import Footer from './componentes/Footer'

const countries = [
  { code: 'ES', name: 'España', capital: 'Madrid' },
  { code: 'FR', name: 'Francia', capital: 'París' },
  { code: 'DE', name: 'Alemania', capital: 'Berlín' },
  { code: 'IT', name: 'Italia', capital: 'Roma' },
  { code: 'GB', name: 'Reino Unido', capital: 'Londres' },
  { code: 'PT', name: 'Portugal', capital: 'Lisboa' },
  { code: 'US', name: 'Estados Unidos', capital: 'Washington D.C.' },
  { code: 'MX', name: 'México', capital: 'Ciudad de México' },
  { code: 'AR', name: 'Argentina', capital: 'Buenos Aires' },
  { code: 'BR', name: 'Brasil', capital: 'Brasilia' },
  { code: 'JP', name: 'Japón', capital: 'Tokio' },
  { code: 'CN', name: 'China', capital: 'Pekín' },
]

const weatherConditions = {
  sunny: { icon: '☀️', desc: 'Soleado' },
  cloudy: { icon: '☁️', desc: 'Nublado' },
  rainy: { icon: '🌧️', desc: 'Lluvioso' },
  storm: { icon: '⛈️', desc: 'Tormenta' },
  snow: { icon: '❄️', desc: 'Nevando' },
  partlyCloudy: { icon: '⛅', desc: 'Parcialmente nublado' },
}

function generateWeather(countryCode) {
  const seed = countryCode.charCodeAt(0) + countryCode.charCodeAt(1)
  const conditions = Object.keys(weatherConditions)
  const todayCondition = conditions[seed % conditions.length]
  
  return {
    current: {
      temp: Math.round(15 + (seed % 20)),
      condition: todayCondition,
      humidity: 40 + (seed % 40),
      wind: 5 + (seed % 25),
    },
    forecast: Array.from({ length: 5 }, (_, i) => ({
      day: ['Hoy', 'Mañana', 'Día 3', 'Día 4', 'Día 5'][i],
      high: Math.round(18 + ((seed + i) % 15)),
      low: Math.round(8 + ((seed + i) % 10)),
      condition: conditions[(seed + i) % conditions.length],
    })),
  }
}

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState('')
  const [savedCountries, setSavedCountries] = useState(() => {
    const saved = localStorage.getItem('weatherCountries')
    return saved ? JSON.parse(saved) : ['ES', 'FR', 'DE']
  })

  useEffect(() => {
    localStorage.setItem('weatherCountries', JSON.stringify(savedCountries))
  }, [savedCountries])

  const handleAddCountry = () => {
    if (selectedCountry && !savedCountries.includes(selectedCountry)) {
      setSavedCountries([...savedCountries, selectedCountry])
      setSelectedCountry('')
    }
  }

  const handleRemoveCountry = (code) => {
    setSavedCountries(savedCountries.filter(c => c !== code))
  }

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-blue-100'}`}>
      <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode((d) => !d)} />

      <main className="max-w-6xl mx-auto px-4 py-8 text-gray-900 dark:text-gray-100">
        <CountrySelector
          countries={countries}
          savedCountries={savedCountries}
          selectedCountry={selectedCountry}
          onSelectedCountryChange={setSelectedCountry}
          onAddCountry={handleAddCountry}
          darkMode={darkMode}
        />

        <LocationsSection
          countries={countries}
          savedCountries={savedCountries}
          generateWeather={generateWeather}
          handleRemoveCountry={handleRemoveCountry}
          weatherConditions={weatherConditions}
          darkMode={darkMode}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
