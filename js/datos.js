// Catálogo de Blue Hour Study.
// Para activar una descarga, pon el archivo en /descargas y escribe su ruta en
// "archivos", por ejemplo: archivos: { a4: 'descargas/parciales-a4.pdf' }.
// Notion no usa archivo, sino el enlace para duplicar la página.

export const CATEGORIAS = {
  estudio: { nombre: 'Estudio', color: 'rosa' },
  trabajo: { nombre: 'Trabajo', color: 'lila' },
  grupos: { nombre: 'Grupos', color: 'lila' },
  cuadernos: { nombre: 'Cuadernos', color: 'lima' },
  bienestar: { nombre: 'Bienestar', color: 'lima' },
  manualidades: { nombre: 'Manualidades', color: 'ocre' },
  bodas: { nombre: 'Bodas', color: 'rosa' },
  bundles: { nombre: 'Bundles', color: 'ocre' },
};

export const FORMATOS = {
  a4: { nombre: 'PDF A4', medida: '21 × 29,7 cm', uso: 'Para carpetas con anillas, apuntes y calendarios de pared.' },
  a5: { nombre: 'PDF A5', medida: '14,8 × 21 cm', uso: 'Para agendas y cuadernos pequeños. Caben dos páginas en una hoja A4.' },
  carta: { nombre: 'PDF Carta', medida: '21,6 × 27,9 cm', uso: 'El tamaño de hoja habitual en buena parte de América.' },
  goodnotes: { nombre: 'GoodNotes', medida: 'PDF para tableta', uso: 'Se importa en GoodNotes, Notability o Samsung Notes y se escribe encima.' },
  notion: { nombre: 'Notion', medida: 'Página para duplicar', uso: 'Se duplica en tu espacio de Notion y se edita desde cualquier dispositivo.' },
};

export const HOJAS = { punteado: 'Punteada', cuadricula: 'Cuadrícula', recortable: 'Recortable', tablas: 'Tablas y listas' };

const foto = (n) => `assets/img/plantillas/${n}.webp`;

export const PLANTILLAS = [
  {
    slug: 'planificador-de-parciales', titulo: 'Planificador de parciales y exámenes', categoria: 'estudio', paginas: 18,
    formatos: ['a4', 'a5', 'goodnotes', 'notion'], hoja: 'tablas', foto: foto('parciales'), archivos: {},
    desc: 'Cronograma por materia, fechas de parciales, control de lecturas y registro de notas.',
    incluye: ['Calendario mensual y cuenta atrás de parciales', 'Temario por materia, con lo leído y lo resumido', 'Registro de notas, trabajos prácticos y recuperatorios', '4 portadas botánicas para elegir'],
  },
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
    slug: 'cuaderno-cornell', titulo: 'Cuaderno Cornell y punteado', categoria: 'cuadernos', paginas: 40,
    formatos: ['a4', 'a5'], hoja: 'punteado', foto: foto('cornell'), archivos: {},
    desc: 'Hojas punteadas, cuadrícula suave y método Cornell con 6 portadas botánicas.',
    incluye: ['Hojas con método Cornell', 'Hojas punteadas', 'Hojas de cuadrícula suave', '6 portadas botánicas'],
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
    slug: 'bullet-journal', titulo: 'Bullet journal y registros de calma', categoria: 'bienestar', paginas: 28,
    formatos: ['a5', 'goodnotes'], hoja: 'punteado', foto: foto('bullet-journal'), archivos: {},
    desc: 'Registro de hábitos, gratitud diaria y páginas punteadas.',
    incluye: ['Registro de hábitos', 'Gratitud diaria', 'Páginas punteadas'],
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
];
