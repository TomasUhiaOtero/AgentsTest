import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from '../App'

const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>)
}

describe('WeatherCard', () => {
  it('renders country name and capital', () => {
    renderWithRouter(<App />)
    expect(screen.getAllByText('España').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Madrid').length).toBeGreaterThan(0)
  })

  it('renders current temperature', () => {
    renderWithRouter(<App />)
    expect(screen.getAllByText(/°C/).length).toBeGreaterThan(0)
  })

  it('renders weather condition icon', () => {
    renderWithRouter(<App />)
    const icons = screen.getAllByText(/[☀️☁️🌧️⛈️❄️⛅]/)
    expect(icons.length).toBeGreaterThan(0)
  })

  it('renders humidity and wind information', () => {
    renderWithRouter(<App />)
    expect(screen.getAllByText(/%/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/km\/h/).length).toBeGreaterThan(0)
  })

  it('renders 5-day forecast', () => {
    renderWithRouter(<App />)
    expect(screen.getAllByText('Pronóstico 5 días').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Hoy').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Mañana').length).toBeGreaterThan(0)
  })

  it('has hover animation classes', () => {
    const { container } = renderWithRouter(<App />)
    const cards = container.querySelectorAll('.transition-all')
    expect(cards.length).toBeGreaterThan(0)
  })

  it('has remove button', () => {
    renderWithRouter(<App />)
    const buttons = document.querySelectorAll('button')
    expect(buttons.length).toBeGreaterThan(0)
  })
})
