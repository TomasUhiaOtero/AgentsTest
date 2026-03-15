---
name: testing
description: Cómo escribir tests.
             Usar cuando: crear tests,
             revisar cobertura.
---

# Testing en Vitest

## Patrón AAA
\`\`\`ts
it('descripción clara', () => {
  // Arrange
  const props = { ... }
  // Act  
  render(<Component {...props} />)
  // Assert
  expect(screen.getByRole('button'))
    .toBeInTheDocument()
})
\`\`\`

## Qué testear
- Comportamiento, no implementación
- Casos de error + edge cases
- Interacciones de usuario