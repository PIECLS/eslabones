export const CADENA = [
  { id: 'm01', numero: 1, nombre: 'Números con signo', estrella: false, deps: [] },
  { id: 'm02', numero: 2, nombre: 'Fracciones y decimales', estrella: false, deps: ['m01'] },
  { id: 'm03', numero: 3, nombre: 'Propiedades de las operaciones', estrella: false, deps: ['m01', 'm02'] },
  { id: 'm04', numero: 4, nombre: 'La letra como número', estrella: false, deps: ['m01', 'm03'] },
  { id: 'm05', numero: 5, nombre: 'Términos semejantes', estrella: true, deps: ['m04'] },
  { id: 'm06', numero: 6, nombre: 'Multiplicar expresiones', estrella: false, deps: ['m03', 'm05'] },
  { id: 'm07', numero: 7, nombre: 'Productos notables y factorización', estrella: true, deps: ['m06'] },
  { id: 'm08', numero: 8, nombre: 'Ecuaciones y despeje', estrella: false, deps: ['m02', 'm05'] },
  {
    id: 'm09',
    numero: 9,
    nombre: 'El plano cartesiano y la función lineal',
    estrella: true,
    deps: ['m02', 'm08'],
  },
  { id: 'm10', numero: 10, nombre: 'Sistemas de ecuaciones', estrella: true, deps: ['m05', 'm08', 'm09'] },
]
