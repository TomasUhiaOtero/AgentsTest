import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders the app title', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /Clima Global/i })).toBeInTheDocument()
  })

  it('renders the add country section', () => {
    render(<App />)
    expect(screen.getByText('Añadir país')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Añadir' })).toBeInTheDocument()
  })

  it('loads saved countries from localStorage', () => {
    localStorage.setItem('weatherCountries', '["ES", "FR"]')
    render(<App />)
    expect(screen.getAllByText('España').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Francia').length).toBeGreaterThan(0)
  })

  it('shows default countries when no localStorage', () => {
    render(<App />)
    expect(screen.getAllByText('España').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Francia').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Alemania').length).toBeGreaterThan(0)
  })

  it('can add a new country', async () => {
    render(<App />)
    const select = screen.getByRole('combobox')
    const addButton = screen.getByRole('button', { name: 'Añadir' })

    fireEvent.change(select, { target: { value: 'IT' } })
    fireEvent.click(addButton)

    await waitFor(() => {
      expect(screen.getAllByText('Italia').length).toBeGreaterThan(0)
    })
  })

  it('can remove a country', async () => {
    localStorage.setItem('weatherCountries', '["ES"]')
    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('España')).toBeInTheDocument()
    })

    const removeButtons = screen.getAllByRole('button')
    const removeButton = removeButtons.find(btn => btn.textContent === '×')
    
    expect(removeButton).toBeInTheDocument()
    fireEvent.click(removeButton)

    await waitFor(() => {
      expect(screen.queryByText('España')).not.toBeInTheDocument()
    })
  })

  it('displays weather information for each country', () => {
    render(<App />)
    expect(screen.getAllByText(/°C/).length).toBeGreaterThan(0)
  })

  it('displays 5-day forecast', () => {
    render(<App />)
    expect(screen.getAllByText('Pronóstico 5 días').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Hoy').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Mañana').length).toBeGreaterThan(0)
  })

  it('shows empty state when no countries selected', async () => {
    localStorage.setItem('weatherCountries', '[]')
    render(<App />)
    
    await waitFor(() => {
      expect(screen.getByText('No hay países seleccionados')).toBeInTheDocument()
    })
  })
})
