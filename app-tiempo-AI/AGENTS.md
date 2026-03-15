# AGENTS.md

## Proyecto
app-tiempo-AI El código fuente está en /src.

## Comandos importantes
- `npm run dev` — servidor de desarrollo
- `npm run test` — ejecutar tests con Vitest
- `npm run build` — build de producción
- `npm run lint` — ESLint

## Antes de modificar código
1. Leer el skill relevante en /skills/
2. Verificar tests existentes
3. Mantener cobertura >80%

## Restricciones
- No modificar archivos en /src/components/ui/ sin aprobación
- Siempre actualizar el tipo en /src/types/ si cambias una API
- Ejecutar tests antes de declarar una tarea completa

## Configuración de Vite
- Alias: `@/` apunta a `/src/`
- Variables de entorno: prefijo `VITE_`
- Puerto dev: 5173
- Proxy en dev: /api → localhost:3000

## Imports correctos
\`\`\`ts
// ✅ Correcto (alias configurado)
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'

// ❌ Incorrecto (relativo largo)
import { Button } from '../../../components/ui/Button'
\`\`\`

## Variables de entorno
\`\`\`ts
// ✅ Con tipado (src/env.d.ts existe)
const apiUrl = import.meta.env.VITE_API_URL

// ❌ No usar process.env en el cliente
\`\`\`