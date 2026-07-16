import { createContext, useContext } from 'react'

export const PerfilContext = createContext(null)

export function usePerfil() {
  const perfil = useContext(PerfilContext)
  if (!perfil) throw new Error('usePerfil debe usarse dentro de PerfilContext.Provider')
  return perfil
}
