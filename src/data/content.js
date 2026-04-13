// Datos del modulo academico usados para renderizar la interfaz.
export const courses = [
  {
    id: 'arquitectura',
    area: 'Ingenieria de software',
    name: 'Arquitectura de software',
    mode: 'Presencial',
    teacher: 'Laura Cardenas',
    seats: '18 cupos disponibles',
    schedule: 'Martes y jueves · 7:00 a. m. - 8:30 a. m.',
    summary:
      'Curso orientado a patrones, estilos de arquitectura y documentacion de decisiones tecnicas.',
  },
  {
    id: 'accesibilidad',
    area: 'Ingenieria web',
    name: 'Accesibilidad y experiencia inclusiva',
    mode: 'Virtual',
    teacher: 'David Acosta',
    seats: '12 cupos disponibles',
    schedule: 'Miercoles · 6:00 p. m. - 9:00 p. m.',
    summary:
      'Profundiza en WCAG 2.1, navegacion por teclado y pruebas con tecnologias de asistencia.',
  },
  {
    id: 'datos',
    area: 'Bases de datos',
    name: 'Analitica para proyectos academicos',
    mode: 'Hibrido',
    teacher: 'Carolina Perez',
    seats: '9 cupos disponibles',
    schedule: 'Viernes · 4:00 p. m. - 7:00 p. m.',
    summary:
      'Integra consultas SQL, cuadros de mando y seguimiento de indicadores academicos.',
  },
]

export const upcomingTasks = [
  'Actualizar los prerrequisitos del curso de Arquitectura de software.',
  'Revisar mensajes de error del formulario de inscripcion antes del cierre de matriculas.',
  'Validar la navegacion por teclado con Tab, Shift+Tab, Enter, Escape y flechas.',
]

export const alerts = [
  'La asignatura Accesibilidad y experiencia inclusiva cambiara de aula virtual el 18 de abril.',
  'El formulario de novedades academicas requiere correo institucional valido.',
  'Se recomienda ejecutar Lighthouse y Axe despues de cada ajuste visual importante.',
]
