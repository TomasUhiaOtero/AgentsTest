---
name: components
description: Cómo crear y estructurar componentes React en este proyecto.
             Usar cuando: crear componentes, refactorizar UI, revisar props.
---

# Skill: Componentes React

## Estructura de archivos
Cada componente vive en su propia carpeta:
\`\`\`
src/components/
  Button/
    Button.tsx       ← componente
    Button.test.tsx  ← tests
    Button.stories.tsx ← storybook (opcional)
    index.ts         ← re-exportación
\`\`\`

## Plantilla base
\`\`\`tsx
import { cn } from '@/lib/utils'

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

export function Button({ variant = 'primary', size = 'md', className, children }: Props) {
  return (
    <button className={cn(baseStyles, variants[variant], sizes[size], className)}>
      {children}
    </button>
  )
}
\`\`\`

## Checklist antes de hacer PR
- [ ] Props tienen tipos explícitos
- [ ] Hay tests para los casos principales
- [ ] El componente es accesible (axe-core pasa)
- [ ] Exportado desde index.ts