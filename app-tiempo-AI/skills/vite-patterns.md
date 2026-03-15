---
name: vite-patterns
description: Patrones específicos de Vite en este proyecto.
             Usar cuando: lazy loading, env vars, configuración
             de build, módulos dinámicos.
---

# Patrones de Vite

## Lazy loading de rutas
\`\`\`tsx
// En el router (React Router v6)
const UserPage = lazy(() => import('@/pages/UserPage'))

// Siempre envolver con Suspense
<Suspense fallback={<PageSkeleton />}>
  <Routes>
    <Route path="/users" element={<UserPage />} />
  </Routes>
</Suspense>
\`\`\`

## Variables de entorno tipadas
El archivo src/env.d.ts declara los tipos:
\`\`\`ts
interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_FEATURE_NEW_UI: string
}
\`\`\`

## Módulos de assets
\`\`\`ts
// Importar SVG como componente
import Logo from '@/assets/logo.svg?react'

// Importar URL de asset
import logoUrl from '@/assets/logo.png'
\`\`\`