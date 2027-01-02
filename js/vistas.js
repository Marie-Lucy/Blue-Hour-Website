// Páginas que se enseñan en la ficha de cada plantilla. Las imágenes están en assets/img/vistas/<slug>/<versión>-<n>.webp
// y se hacen con herramientas/vistas.py a partir de los PDF. Los nombres van en el mismo orden que las páginas.
// "portadas" son las del extra: cuántas hay o sus nombres. "versiones" cambia lo que sea distinto en una versión.
// "pdf" es el tamaño del que salen las imágenes (a4 si no se dice) y "muestra", qué páginas se enseñan si son demasiadas.
export const VISTAS = {
  'student-planner': {
    nombres: ['Portada', 'Sobre mí', 'Índice', 'Cómo usar este planner', 'Año a la vista', 'Mi mes', 'Mi semana', 'Mi día', 'Horario de clases', 'Time-blocking', 'Ficha de materia', 'Fechas importantes', 'Seguimiento de tareas', 'Desglose de proyecto', 'Control de notas', 'Plan para el examen', 'Tracker de comprensión', 'Apuntes Cornell', 'Cuaderno de errores', 'Registro de Pomodoros', 'Lecturas y papers', 'Check-in semanal', 'Tracker de hábitos', 'Brain dump', 'Lo que sí hice', 'Cosas que me recargan', 'Metas del semestre', 'Presupuesto mensual', 'Mis contactos', 'Oportunidades', 'Logros para el CV', 'Hoja rayada', 'Hoja cuadriculada', 'Hoja de puntos'],
    portadas: ['rayas verdes', 'rayas frambuesa', 'fresas', 'lunares'],
  },
  'agenda-diaria-2027': {
    nombres: ['Año 2027', 'Cumpleaños', 'Mis metas de 2027', 'Enero', 'Febrero', 'Mi semana', '1 de enero', '2 de enero', '3 de enero', '4 de enero', 'Quiero leer y ver', 'Notas'],
    muestra: [1, 2, 3, 4, 5, 16, 69, 70, 71, 72, 434, 435], pdf: 'a5', portadas: 4, versiones: { negro: { portadas: 2 } },
  },
  'agenda-diaria-sin-fechas': {
    nombres: ['Día', 'Día', 'Día', 'Día', 'Mes', 'Mi semana', 'Mi año', 'Pendientes', 'Notas con cuadrícula', 'Ideas', 'Notas con rayas', 'Quiero leer y ver'],
    pdf: 'a5', portadas: 4, versiones: { negro: { portadas: 2 } },
  },
  'tarjetas-de-estudio': {
    apaisada: true, nombres: ['Rayas', 'Lacitos', 'Festón', 'Vichy', 'Con margen', 'Puntos', 'Con marco', 'Cuadrícula', 'Blanco y negro 1', 'Blanco y negro 2'],
    versiones: { negro: { nombres: ['Blanco y negro 1', 'Blanco y negro 2'] } },
  },
  'tarjetas-concepto-y-definicion': { apaisada: true, nombres: ['Orquídea rosa', 'Lirio', 'Orquídea azul'] },
  'stickers-de-estudio': { nombres: ['Etiquetas', 'Frases', 'Dibujos', 'Abecedario', 'Fechas y listas', 'Cintas y marcos', 'Memo pads', 'Memo pads con forma'] },
  'planificador-de-parciales': {
    nombres: ['Mis parciales', 'Cuenta atrás', 'Mes de parciales', 'Temario', 'Control de lecturas', 'Semana de estudio', 'Mi día de estudio', 'Trabajos y entregas', 'Registro de notas', 'El día antes', 'Cómo me fue', 'Apuntes'],
    portadas: 4, versiones: { negro: { portadas: 2 } },
  },
  'cierre-de-ciclo': { nombres: ['Cierre de ciclo y apuntes'] },
  'diario-de-idiomas': { nombres: ['Índice', 'Metas y plan', 'Pronunciación', 'Lo básico', 'Números y fechas', 'Palabras nuevas', 'Fichas de palabras', 'Vocabulario por tema', 'Frases y expresiones', 'Gramática', 'Verbos', 'Escritura', 'Mis errores', 'Lectura y escucha', 'Conversación', 'Repaso', 'Letras nuevas'] },
  'cuaderno-cornell': {
    nombres: ['Cornell con rayas', 'Cornell de puntos', 'Cornell cuadriculada', 'Cornell en blanco', 'Cornell con rayas', 'Cornell de puntos', 'Cornell cuadriculada', 'Cornell en blanco', 'Notas', 'Mis ideas', 'Mis apuntes', 'Cómo usar el método'],
    portadas: 4, versiones: { negro: { portadas: 2 } },
  },
  'bullet-journal': {
    nombres: ['Índice y claves', 'Mi año', 'Mi mes', 'Mi semana', 'Mi día', 'Mis hábitos', 'Mi ánimo', 'Mi sueño', 'Agua del mes', 'Gracias por', 'Para cuidarme', 'Mis metas', 'Así fue mi mes', 'Hoja de puntos'],
    portadas: 4, versiones: { negro: { portadas: 2 } },
  },
};

const versionDe = (p, version) => version || p.versiones?.[0].id || (p.archivosNegro ? 'color' : 'unica');
/** Páginas y portadas de una versión: [{ nombre, src, extra }] */
export function vistasDe(p, version) {
  const base = VISTAS[p.slug];
  if (!base) return [];
  const id = versionDe(p, version);
  const v = { ...base, ...base.versiones?.[id] };
  const portadas = typeof v.portadas === 'number' ? Array.from({ length: v.portadas }, (_, i) => String(i + 1)) : v.portadas || [];
  const ruta = (n) => `assets/img/vistas/${p.slug}/${id}-${n}.webp`;
  return [
    ...v.nombres.map((nombre, i) => ({ nombre, src: ruta(i + 1) })),
    ...portadas.map((n, i) => ({ nombre: `Portada extra: ${n}`.replace(/: (\d)$/, ' $1'), src: ruta(`portada-${i + 1}`), extra: true })),
  ];
}
/** «Ver las 34 páginas», «Ver la hoja» */
export function textoVer(p, version) {
  const n = vistasDe(p, version).filter((v) => !v.extra).length;
  const hojas = p.tarjetas || p.stickers;
  if (VISTAS[p.slug]?.muestra) return `Ver ${n} páginas de muestra`;
  return n === 1 ? 'Ver la hoja en grande' : `Ver las ${n} ${hojas ? 'hojas' : 'páginas'}`;
}
