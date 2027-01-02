// Catálogo de Blue Hour Study.
// Para activar una descarga, pon el archivo en /descargas y escribe su ruta en
// "archivos", por ejemplo: archivos: { a4: 'descargas/parciales-a4.pdf' }.
// Si hay una versión en blanco y negro, sus rutas van en "archivosNegro".
// Si hay más versiones, van en "versiones": la primera usa "archivos" y las demás llevan los suyos.
// "extra" es una descarga opcional aparte, como las portadas. Cada versión puede llevar la suya, con su "extraNombre".
// Notion no usa archivo, sino el enlace para duplicar la página.

export const CATEGORIAS = {
  estudio: { nombre: 'Estudio', color: 'rosa' },
  tarjetas: { nombre: 'Tarjetas', color: 'rosa' },
  stickers: { nombre: 'Stickers', color: 'lima' },
  agendas: { nombre: 'Agendas', color: 'rosa' },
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
  png: { nombre: 'PNG sueltos', medida: 'Imágenes sin fondo', uso: 'Un ZIP con cada pieza por separado, para arrastrarla a tus apuntes digitales.' },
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

// Los stickers también van sueltos, en un ZIP de imágenes sin fondo
const STICKERS = ['a4', 'a5', 'carta', 'goodnotes', 'png'];
const stickers = (n) => ({ ...pdf(n, 'a5'), png: `descargas/${n}-png.zip` });

export const PLANTILLAS = [
  {
    slug: 'student-planner', titulo: 'Student planner', categoria: 'agendas', paginas: 34, pestana: 'rosa',
    formatos: ['a4', 'a5', 'carta', 'goodnotes'], hoja: 'tablas', foto: foto('student-planner'), archivos: pdf('student-planner', 'a5'),
    extra: { nombre: '8 portadas para elegir', archivos: pdf('student-planner-portadas', 'a5') },
    usos: { goodnotes: 'Toca el índice o una pestaña para ir a cada sección. Se importa en GoodNotes, Notability o Samsung Notes.' },
    desc: 'Tu semestre completo en un planner: clases, entregas, exámenes, hábitos y gastos.',
    incluye: ['Año, mes, semana, día y horario de clases', 'Ficha de materia, entregas, proyectos y notas', 'Plan para el examen, apuntes Cornell y cuaderno de errores', 'Check-in semanal, hábitos y brain dump', 'Metas, presupuesto, contactos y logros para el CV', 'Hojas rayada, cuadriculada y de puntos', 'Sin fechas, para usarlo cualquier semestre'],
  },
  {
    slug: 'agenda-diaria-2027', titulo: 'Agenda diaria 2027', categoria: 'agendas', paginas: 437, pestana: 'rosa',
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
    slug: 'tarjetas-de-estudio', titulo: 'Tarjetas de estudio', categoria: 'tarjetas', paginas: 10, tarjetas: 40,
    formatos: ['a4', 'carta', 'goodnotes'], hoja: 'recortable', foto: foto('tarjetas-simples'), usos: USOS_TARJETAS,
    archivos: pdf('tarjetas-simples'), archivosNegro: pdf('tarjetas-simples-blanco-y-negro'),
    desc: 'Index cards sencillas en varios colores, con espacio para escribir y sin adornos que distraigan.',
    incluye: ['8 diseños en rosa, pétalo, verde y blanco', 'Los 8 diseños con fondo blanco y líneas negras', 'Con renglones, con puntos y con cuadrícula', 'Miden 12,7 × 7,6 cm'],
  },
  {
    slug: 'stickers-de-estudio', titulo: 'Stickers de estudio y memo pads', categoria: 'stickers', paginas: 8, stickers: 337, pestana: 'lima',
    formatos: STICKERS, hoja: 'recortable', foto: foto('stickers-estudio'), archivos: stickers('stickers-de-estudio'),
    usos: {
      a4: 'Imprime al 100 % en papel adhesivo y recorta por la línea fina.',
      a5: 'Los mismos stickers, más pequeños. Imprime en papel adhesivo y recorta por la línea fina.',
      carta: 'Imprime al 100 % en papel adhesivo y recorta por la línea fina.',
      goodnotes: 'Las 8 hojas en PDF, para recortar cada pieza con el lazo. Si prefieres arrastrarlas ya recortadas, elige PNG sueltos.',
      png: 'Un ZIP con los 337 stickers sin fondo, en carpetas. Descomprímelo y arrástralos a GoodNotes, Notability o Samsung Notes.',
    },
    versiones: [
      { id: 'rosa', nombre: 'Rosa y verde', foto: foto('stickers-estudio') },
      { id: 'chocolate', nombre: 'Chocolate y azul', foto: foto('stickers-estudio-chocolate'), archivos: stickers('stickers-de-estudio-chocolate-y-azul') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('stickers-estudio-negro'), archivos: stickers('stickers-de-estudio-blanco-y-negro') },
    ],
    desc: 'Etiquetas, dibujos, abecedario y notas para tu agenda y tus apuntes.',
    incluye: ['Etiquetas para parciales, entregas y pendientes', 'Frases de ánimo y 25 dibujos', 'Abecedario con ñ, tildes y números', 'Días, meses, listas y casillas', 'Cintas, marcos y 10 memo pads', 'En blanco y negro, para colorear'],
  },
  {
    slug: 'tarjetas-concepto-y-definicion', titulo: 'Tarjetas de concepto y definición', categoria: 'tarjetas', paginas: 3, tarjetas: 12, pestana: 'lima',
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
    incluye: ['Fechas de parciales, mes y cuenta atrás de 30 días', 'Temario con tres repasos y control de lecturas', 'Semana y día de estudio', 'Entregas y notas, con recuperatorios', 'Botones, lazos y estrellas en las versiones a color', 'Sin fechas, para usarlo cualquier año'],
  },
  {
    slug: 'cierre-de-ciclo', titulo: 'Cierre de ciclo y apuntes', categoria: 'estudio', paginas: 1, pestana: 'lima',
    formatos: ['a4', 'a5', 'carta', 'goodnotes'], hoja: 'tablas', foto: foto('cierre-de-ciclo'), archivos: pdf('cierre-de-ciclo', 'a5'),
    versiones: [
      { id: 'color', nombre: 'A color', foto: foto('cierre-de-ciclo') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('cierre-de-ciclo-negro'), archivos: pdf('cierre-de-ciclo-blanco-y-negro', 'a5') },
    ],
    desc: 'Una hoja para ordenar tus apuntes y cerrar el semestre antes de las vacaciones.',
    incluye: ['Tabla para 8 materias: digitalizado, en físico o reciclado', 'Listas de cierre digital, físico y mental', 'Seis ideas para usar las hojas que te sobraron'],
  },
  {
    slug: 'diario-de-idiomas', titulo: 'Diario de idiomas', categoria: 'estudio', paginas: 17,
    formatos: ['a4', 'a5', 'carta', 'goodnotes'], hoja: 'tablas', foto: foto('idiomas'), archivos: pdf('diario-de-idiomas', 'a5'),
    usos: { goodnotes: 'Toca un sello del índice o una pestaña para ir a su página. Se importa en GoodNotes, Notability o Samsung Notes.' },
    versiones: [
      { id: 'rosa', nombre: 'Rosa y verde', foto: foto('idiomas') },
      { id: 'chocolate', nombre: 'Chocolate y azul', foto: foto('idiomas-chocolate'), archivos: pdf('diario-de-idiomas-chocolate-y-azul', 'a5') },
      { id: 'negro', nombre: 'Blanco y negro', foto: foto('idiomas-negro'), archivos: pdf('diario-de-idiomas-blanco-y-negro', 'a5') },
    ],
    desc: 'Palabras, gramática y conversación en un solo cuaderno, para cualquier idioma.',
    incluye: ['Palabras nuevas con pronunciación, significado y oración', 'Vocabulario por tema, frases y verbos', 'Gramática: cómo se forma, cuándo se usa y ejemplos', 'Escritura con espacio para correcciones y registro de errores', 'Lectura, escucha, conversación y repaso', 'Cuadrícula para practicar otros alfabetos'],
  },
  {
    slug: 'agenda-diaria-sin-fechas', titulo: 'Agenda diaria sin fechas', categoria: 'agendas', paginas: 12, pestana: 'lima',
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
];
