// Plantillas por hacer: solo se ven en el estudio, como borradores. No van en la versión pública.
// Cuando una tenga sus archivos, pásala a PLANTILLAS en datos.js.
const foto = (n) => `assets/img/plantillas/${n}.webp`;

export const PENDIENTES = [
  {
    slug: 'organizador-de-trabajo', titulo: 'Organizador de trabajo y proyectos', categoria: 'trabajo', paginas: 24,
    formatos: ['a4', 'goodnotes', 'notion'], hoja: 'tablas', foto: foto('trabajo'), archivos: {},
    desc: 'Matriz semanal de prioridades, minutas de reunión y seguimiento de clientes.',
    incluye: ['Matriz semanal de prioridades', 'Minutas de reunión', 'Seguimiento de clientes'],
  },
  {
    slug: 'agenda-de-boda', titulo: 'Agenda de boda botánica', categoria: 'bodas', paginas: 32,
    formatos: ['a4', 'carta'], hoja: 'tablas', foto: foto('boda'), archivos: {},
    desc: 'Lista de invitados, distribución de mesas, proveedores y presupuesto ilustrado.',
    incluye: ['Lista de invitados', 'Distribución de mesas', 'Contactos de proveedores', 'Presupuesto ilustrado'],
  },
  {
    slug: 'cuaderno-de-patrones', titulo: 'Cuaderno de manualidades y patrones', categoria: 'manualidades', paginas: 14,
    formatos: ['a4'], hoja: 'cuadricula', foto: foto('patrones'), archivos: {},
    desc: 'Cuadrículas para punto cruz, inventario de hilos y fichas de proyectos.',
    incluye: ['Cuadrículas para punto cruz', 'Inventario de hilos', 'Fichas de proyecto'],
  },
  {
    slug: 'organizador-de-grupos', titulo: 'Organizador de grupos y entregas', categoria: 'grupos', paginas: 12,
    formatos: ['a4', 'goodnotes', 'notion'], hoja: 'tablas', foto: foto('grupos'), archivos: {},
    desc: 'Reparto de tareas, actas de reunión y fechas límite para trabajos en equipo.',
    incluye: ['Reparto de tareas', 'Actas de reunión', 'Fechas límite'],
  },
  {
    slug: 'stickers-botanicos', titulo: 'Stickers botánicos y etiquetas', categoria: 'manualidades', paginas: 8,
    formatos: ['a4', 'a5'], hoja: 'recortable', foto: foto('stickers'), archivos: {},
    desc: 'Sellos, etiquetas vintage y marcos florales para imprimir y recortar.',
    incluye: ['Sellos', 'Etiquetas vintage', 'Marcos florales'],
  },
  {
    slug: 'cajitas-de-regalo', titulo: 'Cajitas de regalo y origami', categoria: 'manualidades', paginas: 10,
    formatos: ['a4'], hoja: 'recortable', foto: foto('cajitas'), archivos: {},
    desc: 'Moldes con líneas de pliegue y corte para armar sobres, cajas y detalles.',
    incluye: ['Moldes de cajas', 'Moldes de sobres', 'Líneas de pliegue y corte marcadas'],
  },
  {
    slug: 'kit-de-papeleria', titulo: 'Kit completo de papelería botánica', categoria: 'bundles', paginas: 36,
    formatos: ['a4', 'a5', 'goodnotes'], hoja: 'recortable', foto: foto('kit-papeleria'), archivos: {},
    desc: 'Separadores, notas adhesivas imprimibles, portadas y calendarios.',
    incluye: ['Separadores', 'Notas adhesivas imprimibles', 'Portadas', 'Calendarios'],
  },
].map((p) => ({ ...p, estado: 'borrador' }));
