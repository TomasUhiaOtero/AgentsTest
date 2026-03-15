---
name: api-calls
description: Fetching de datos.
             Usar cuando: llamadas
             a API, React Query.
---

# Llamadas a API

## Con React Query
\`\`\`ts
export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => 
      api.get('/users'),
    staleTime: 5 * 60 * 1000
  })
}
\`\`\`

## Manejo de errores
Usar el ErrorBoundary global.
Loguear con logger.error().