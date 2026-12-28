// Catálogo de Blue Hour Study.
// Para activar una descarga, pon el archivo en /descargas y escribe su ruta en
// "archivos", por ejemplo: archivos: { a4: 'descargas/parciales-a4.pdf' }.
// Si hay una versión en blanco y negro, sus rutas van en "archivosNegro".
// Si hay más versiones, van en "versiones": la primera usa "archivos" y las demás llevan los suyos.
// "extra" es una descarga opcional aparte, como las portadas. Cada versión puede llevar la suya, con su "extraNombre".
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
  a6: { nombre: 'PDF A6', medida: '10,5 × 14,8 cm', uso: 'Para agendas de bolsillo. Caben cuatro páginas en una hoja A4.' },
  a5: { nombre: 'PDF A5', medida: '14,8 × 21 cm', uso: 'Para agendas y cuadernos pequeños. Caben dos páginas en una hoja A4.' },
  carta: { nombre: 'PDF Carta', medida: '21,6 × 27,9 cm', uso: 'El tamaño de hoja habitual en buena parte de América.' },
  goodnotes: { nombre: 'GoodNotes', medida: 'PDF para tableta', uso: 'Se importa en GoodNotes, Notability o Samsung Notes y se escribe encima.' },
  notion: { nombre: 'Notion', medida: 'Página para duplicar', uso: 'Se duplica en tu espacio de Notion y se edita desde cualquier dispositivo.' },
};

export const HOJAS = { punteado: 'Punteada', cuadricula: 'Cuadrícula', recortable: 'Recortable', tablas: 'Tablas y listas' };

const foto = (n) => `assets/img/plantillas/${n}.webp`;

const pdfDe = (n, formatos) => Object.fromEntries(formatos.map((f) => [f, `descargas/${n}-${f}.pdf`]));
const pdf = (n, ...mas) => pdfDe(n, ['a4', 'carta', 'goodnotes', ...mas]);
const USOS_TARJETAS = {
  a4: 'Cuatro tarjetas por hoja, con marcas de corte. Imprime al 100 %.',
  carta: 'Cuatro tarjetas por hoja, con marcas de corte. Imprime al 100 %.',
  goodnotes: 'Una tarjeta por página, para escribir encima en GoodNotes o Notability.',
};

// La agenda con fechas solo va por páginas sueltas; la que no lleva fechas también viene varias por hoja
const AGENDA = ['a6', 'a5', 'goodnotes'];
const AGENDA_LIBRE = ['a6', 'a5', 'a4', 'carta', 'goodnotes'];

export const PLANTILLAS = [
  {
    slug: 'agenda-diaria-2027', titulo: 'Agenda diaria 2027', categoria: 'cuadernos', paginas: 437, pestana: 'rosa',
    formatos: AGENDA, hoja: 'cuadricula', foto: foto('agenda-2027'), archivos: pdfDe('agenda-diaria-2027', AGENDA),
    extra: { nombre: '4 portadas con luna', archivos: pdfDe('agenda-diaria-2027-portadas', AGENDA) },
    usos: {
      a6: 'Tamaño de bolsillo. Imprime al 100 % para que los cuadros midan 3,7 mm.',
      a5: 'Más espacio para escribir. Imprime al 100 % para que los cuadros midan 3,7 mm.',
      goodnotes: 'Con pestañas por mes. Toca un día en el calendario y vas a su página. Se importa en GoodNotes, Notability o Samsung Notes.',
    },
    versiones: [
      { id: 'color', nombre: 'A color', foto: foto('agenda-2027') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('agenda-2027-negro'), archivos: pdfDe('agenda-diaria-2027-blanco-y-negro', AGENDA), extra: pdfDe('agenda-diaria-2027-portadas-blanco-y-negro', AGENDA), extraNombre: '2 portadas sencillas' },
    ],
    desc: 'Una página para cada día del año, con cuadrícula fina y tres pendientes arriba.',
    incluye: ['Los 365 días de 2027', 'Calendario del año, 12 meses y 53 semanas', 'Mañana, hora azul y noche marcadas al costado', 'Cumpleaños, metas, lecturas y notas', 'En blanco y negro, con puntos en vez de cuadros'],
  },
  {
    slug: 'tarjetas-de-estudio', titulo: 'Tarjetas de estudio', categoria: 'estudio', paginas: 10, tarjetas: 40,
    formatos: ['a4', 'carta', 'goodnotes'], hoja: 'recortable', foto: foto('tarjetas-simples'), usos: USOS_TARJETAS,
    archivos: pdf('tarjetas-simples'), archivosNegro: pdf('tarjetas-simples-blanco-y-negro'),
    desc: 'Index cards sencillas en varios colores, con espacio para escribir y sin adornos que distraigan.',
    incluye: ['8 diseños en rosa, pétalo, verde y blanco', 'Los 8 diseños con fondo blanco y líneas negras', 'Con renglones, con puntos y con cuadrícula', 'Miden 12,7 × 7,6 cm'],
  },
  {
    slug: 'tarjetas-concepto-y-definicion', titulo: 'Tarjetas de concepto y definición', categoria: 'estudio', paginas: 3, tarjetas: 12, pestana: 'lima',
    formatos: ['a4', 'carta', 'goodnotes'], hoja: 'recortable', foto: foto('tarjetas-concepto'), usos: USOS_TARJETAS,
    archivos: pdf('tarjetas-concepto-definicion'), archivosNegro: pdf('tarjetas-concepto-definicion-blanco-y-negro'),
    desc: 'Un concepto por tarjeta, con su definición y una flor en la esquina.',
    incluye: ['Orquídea rosa, lirio y orquídea azul', 'Cada flor en 4 colores', 'Versión en blanco y negro para gastar menos tinta', 'Miden 12,7 × 7,6 cm'],
  },
  {
    slug: 'planificador-de-parciales', titulo: 'Planificador de parciales y exámenes', categoria: 'estudio', paginas: 12,
    formatos: ['a4', 'a5', 'carta', 'goodnotes'], hoja: 'tablas', foto: foto('parciales'), archivos: pdf('planificador-de-parciales', 'a5'),
    extra: { nombre: '4 portadas con lunares', archivos: pdf('planificador-de-parciales-portadas', 'a5') },
    usos: { goodnotes: 'Con pestañas al costado que llevan a cada sección. Se importa en GoodNotes, Notability o Samsung Notes.' },
    versiones: [
      { id: 'rosa', nombre: 'Rosa y verde', foto: foto('parciales-rosa') },
      { id: 'chocolate', nombre: 'Chocolate y azul', foto: foto('parciales-chocolate'), archivos: pdf('planificador-de-parciales-chocolate-y-azul', 'a5'), extra: pdf('planificador-de-parciales-portadas-chocolate-y-azul', 'a5') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('parciales-negro'), archivos: pdf('planificador-de-parciales-blanco-y-negro', 'a5'), extra: pdf('planificador-de-parciales-portadas-blanco-y-negro', 'a5'), extraNombre: '2 portadas sencillas' },
    ],
    desc: 'Tus fechas, el temario y las notas de cada materia, en páginas limpias para escribir.',
    incluye: ['Fechas de parciales, mes y cuenta atrás de 30 días', 'Temario con tres repasos y control de lecturas', 'Semana y día de estudio', 'Entregas y notas, con recuperatorios', 'Sin fechas, para usarlo cualquier año'],
  },
  {
    slug: 'agenda-diaria-sin-fechas', titulo: 'Agenda diaria sin fechas', categoria: 'cuadernos', paginas: 12,
    formatos: AGENDA_LIBRE, hoja: 'cuadricula', foto: foto('agenda-sin-fechas'), archivos: pdfDe('agenda-diaria-sin-fechas', AGENDA_LIBRE),
    extra: { nombre: '4 portadas con luna', archivos: pdfDe('agenda-diaria-sin-fechas-portadas', AGENDA_LIBRE) },
    usos: {
      a6: 'Tamaño de bolsillo. Imprime al 100 % para que los cuadros midan 3,7 mm.',
      a5: 'Más espacio para escribir. Imprime al 100 % para que los cuadros midan 3,7 mm.',
      a4: 'Cuatro páginas por hoja, para cortar. Imprime al 100 %.',
      carta: 'Dos páginas por hoja, con marcas de corte. Imprime al 100 %.',
      goodnotes: 'Copia la página que necesites las veces que quieras. Se importa en GoodNotes, Notability o Samsung Notes.',
    },
    versiones: [
      { id: 'color', nombre: 'A color', foto: foto('agenda-sin-fechas') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('agenda-sin-fechas-negro'), archivos: pdfDe('agenda-diaria-sin-fechas-blanco-y-negro', AGENDA_LIBRE), extra: pdfDe('agenda-diaria-sin-fechas-portadas-blanco-y-negro', AGENDA_LIBRE), extraNombre: '2 portadas sencillas' },
    ],
    desc: 'La página diaria para empezar cuando quieras e imprimir las veces que haga falta.',
    incluye: ['Página del día en 4 colores', 'Mes, semana y año', 'Pendientes, lecturas e ideas', 'Notas con cuadros, puntos y renglones'],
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
    slug: 'cuaderno-cornell', titulo: 'Hojas Cornell y punteadas', categoria: 'cuadernos', paginas: 12,
    formatos: ['a4', 'a5', 'carta', 'goodnotes'], hoja: 'punteado', foto: foto('cornell'), archivos: pdf('cuaderno-cornell', 'a5'),
    extra: { nombre: '4 portadas a rayas', archivos: pdf('cuaderno-cornell-portadas', 'a5') },
    versiones: [
      { id: 'color', nombre: 'A color', foto: foto('cornell') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('cornell-negro'), archivos: pdf('cuaderno-cornell-blanco-y-negro', 'a5'), extra: pdf('cuaderno-cornell-portadas-blanco-y-negro', 'a5'), extraNombre: '2 portadas sencillas' },
    ],
    desc: 'Apuntes, ideas clave y resumen en la misma hoja, con rayitas finas y botones pequeños.',
    incluye: ['Hojas Cornell con renglones, puntos, cuadrícula y lisas', 'Una hoja completa de renglones y otra punteada', 'Índice para marcar lo que ya repasaste', 'El método explicado en cinco pasos'],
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
    slug: 'bullet-journal', titulo: 'Bullet journal y registros de calma', categoria: 'bienestar', paginas: 14,
    formatos: ['a4', 'a5', 'carta', 'goodnotes'], hoja: 'punteado', foto: foto('bullet-journal'), archivos: pdf('bullet-journal', 'a5'),
    extra: { nombre: '4 portadas de cuadritos', archivos: pdf('bullet-journal-portadas', 'a5') },
    usos: { goodnotes: 'Con pestañas al costado que llevan a cada sección. Se importa en GoodNotes, Notability o Samsung Notes.' },
    versiones: [
      { id: 'rosa', nombre: 'Rosa y verde', foto: foto('bullet-journal') },
      { id: 'chocolate', nombre: 'Chocolate y azul', foto: foto('bullet-journal-chocolate'), archivos: pdf('bullet-journal-chocolate-y-azul', 'a5'), extra: pdf('bullet-journal-portadas-chocolate-y-azul', 'a5') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('bullet-journal-negro'), archivos: pdf('bullet-journal-blanco-y-negro', 'a5'), extra: pdf('bullet-journal-portadas-blanco-y-negro', 'a5'), extraNombre: '2 portadas sencillas' },
    ],
    desc: 'Tu mes, tus hábitos y tu ánimo, con lacitos y dibujos para colorear.',
    incluye: ['Año, mes, semana y día', 'Flores para el ánimo, lunas para el sueño y gotas para el agua', 'Hábitos, metas y gratitud', 'Ideas para cuidarte y cierre del mes', 'Índice con claves y una hoja punteada', 'Sin fechas, para usarlo cualquier año'],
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
