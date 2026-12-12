/* ==========================================================================
   CONFIG DEL TALLER: es lo único que se cambia por cliente.
   Todo lo que dice EJEMPLO o [completar] se reemplaza con los datos reales
   antes de mostrarle la página al dueño. Ver LEEME.md.
   ========================================================================== */
window.TALLER = {
  // true muestra la franja «Demo con datos de ejemplo» y las marcas [completar].
  // Ponlo en false cuando ya cargaste los datos reales del taller.
  modoEjemplo: false,

  nombre: 'Full Detail',
  bajada: 'Concepción',
  ciudad: 'Concepción',
  direccion: 'Av. Los Carrera 2000',
  whatsapp: '56962467601',
  instagram: 'https://www.instagram.com/fulldetailconcepcion/',
  google: 'https://www.google.com/maps/place/Full+Detail+Concepci%C3%B3n/@-36.8167086,-73.0355375,17z',

  // Título grande del inicio. Usa \n para cortar la línea donde quieras.
  titulo: '23 años de\nexperiencia',
  subtitulo: 'Detailers desde 2003. Cerámico, PPF, pintura y desabolladura, reparación de llantas y detailing en Av. Los Carrera, Concepción. Eliges el servicio, ves el precio y pides hora por WhatsApp.',

  // Color de acento de la marca del taller (puntos, aguja, detalles). Uno oscuro o saturado se ve mejor sobre el gris claro.
  colores: { acento: '#c8102e' },

  // Precios «desde» en CLP para un sedán. EJEMPLO: no son precios de ningún taller.
  // usaTamano: el tamaño del vehículo cambia el precio. usaPintura: el estado de la pintura cambia el precio.
  // destacado: aparece en el inicio y en el tacómetro. unidad: texto opcional después del precio.
  servicios: [
    // PRECIOS DE REFERENCIA: full-detail no publica precios. Son estimaciones de mercado en CLP para un sedán; confirmar con el taller antes de mostrarlos como suyos.
    { id: 'ceramico',   nombre: 'Tratamiento cerámico',      corto: 'Cerámico',   incluye: 'Lavado y descontaminado con claybar, corrección de barniz, cerámico Cquartz CarPro y detallado interior básico', para: 'Para que el brillo dure y la pintura repela el agua.', precio: 250000, usaTamano: true,  usaPintura: true,  destacado: true },
    { id: 'ppf',        nombre: 'PPF, film de protección',   corto: 'PPF',        incluye: 'Film de protección de pintura (full PPF de 190 micras, duración de 8 años) o por paquetes', para: 'Para proteger la pintura de piedras y rayas.', precio: 450000, usaTamano: true,  usaPintura: false, destacado: true },
    { id: 'pintura',    nombre: 'Desabolladura y pintura',   corto: 'Pintura',    incluye: 'Reparación de la pieza y pintura premium igualada', para: 'Para golpes, abollones y rayones.', precio: 90000,  usaTamano: false, usaPintura: false, destacado: true, unidad: 'por pieza' },
    { id: 'llantas',    nombre: 'Reparación de llantas',     corto: 'Llantas',    incluye: 'Reparación de llantas de aleación, también pintura y powder coating', para: 'Para llantas abolladas, rayadas o con otro color.', precio: 40000,  usaTamano: false, usaPintura: false, destacado: true, unidad: 'por llanta' },
    { id: 'pulido',     nombre: 'Pulido y detailing',        corto: 'Pulido',     incluye: 'Lavado, descontaminado y pulido para recuperar la pintura', para: 'Para una pintura opaca o con rayas finas.', precio: 100000, usaTamano: true,  usaPintura: true,  destacado: false },
    { id: 'interior',   nombre: 'Interior y ozono',          corto: 'Interior',   incluye: 'Limpieza profunda del interior y sanitizado con ozono', para: 'Para olores, manchas y tapiz sucio.', precio: 50000,  usaTamano: true,  usaPintura: false, destacado: false },
  ],


  // El tamaño multiplica los servicios con usaTamano. EJEMPLO.
  tamanos: [
    { id: 'city',      nombre: 'City car',  mult: 0.9 },
    { id: 'sedan',     nombre: 'Sedán',     mult: 1 },
    { id: 'suv',       nombre: 'SUV',       mult: 1.2 },
    { id: 'camioneta', nombre: 'Camioneta', mult: 1.35 },
  ],

  // El estado de la pintura multiplica los servicios con usaPintura. EJEMPLO.
  pinturas: [
    { id: 'cuidada',  nombre: 'Bien cuidada',       linea: 'Sin rayas a la vista',         msg: 'bien cuidada',       mult: 1 },
    { id: 'finas',    nombre: 'Con rayas finas',    linea: 'Se ven al sol, no se sienten', msg: 'con rayas finas',    mult: 1.1 },
    { id: 'marcadas', nombre: 'Con rayas marcadas', linea: 'Se sienten al pasar la uña',   msg: 'con rayas marcadas', mult: 1.25 },
  ],

  // Horario real del taller en hora de Chile. EJEMPLO. Día sin tramos = cerrado.
  // Cada tramo es ['HH:MM', 'HH:MM']. Se puede poner más de uno (ej. corte para almorzar).
  horario: {
    zona: 'America/Santiago',
    dias: {
      lun: [['09:00', '13:30'], ['15:30', '18:30']],
      mar: [['09:00', '13:30'], ['15:30', '18:30']],
      mie: [['09:00', '13:30'], ['15:30', '18:30']],
      jue: [['09:00', '13:30'], ['15:30', '18:30']],
      vie: [['09:00', '13:30'], ['15:30', '18:30']],
      sab: [],
      dom: [],
    },
    feriados: ['2026-12-25', '2027-01-01', '2027-04-02', '2027-04-03', '2027-05-01', '2027-05-21'],
  },

  // Cotizador: cuántos días se ofrecen y los bloques para elegir. EJEMPLO.
  agenda: {
    diasAMostrar: 6,
    bloques: [
      { id: 'manana', nombre: 'Mañana', rango: '9:00 a 13:30' },
      { id: 'tarde',  nombre: 'Tarde',  rango: '15:30 a 18:30' },
    ],
  },
  redondeo: 1000, // el total se redondea a miles

  // Fotos del Instagram del taller (rutas dentro de fotos/ o URLs). Lista vacía o rutas vacías muestran los espacios marcados.
  // Recomendado: 6 fotos de unos 960 px de ancho, JPG o WebP de menos de 200 KB cada una.
  // La galería las muestra en 4:5 (el formato de Instagram) sin estirarlas; al tocarlas se ven completas.
  // pos (opcional): qué parte de la foto queda a la vista si hay que recortarla, ej. pos: '50% 30%' (horizontal y vertical).
  fotos: [
    { src: 'fotos/tesla.jpg',       texto: 'Tesla Model 3 rojo con tratamiento cerámico' },
    { src: 'fotos/blazer.jpg',      texto: 'Chevrolet Blazer RS rojo con tratamiento cerámico', pos: '50% 45%' },
    { src: 'fotos/range-rover.jpg', texto: 'Range Rover Sport negro con tratamiento cerámico' },
    { src: 'fotos/audi-q3.jpg',     texto: 'Audi Q3 gris con tratamiento cerámico', pos: '50% 35%' },
    { src: 'fotos/bmw-x5.jpg',      texto: 'BMW X5 negro con tratamiento cerámico' },
    { src: 'fotos/mustang.jpg',     texto: 'Ford Mustang GT blanco con franjas negras' },
  ],


  // Reseñas REALES de Google del taller, copiadas tal cual. Nunca inventarlas.
  // estrellas (opcional): las que puso esa persona en Google, de 1 a 5. Vacío no muestra estrellas.
  // Mientras estén vacías se muestran como espacios por completar.
  resenas: {
    nota: '4,0',
    total: '12',
    lista: [
      { autor: 'Felipe', texto: 'Excelente servicio y a precio justo. Totalmente recomendable. Trabajo de reparación de abollón en llanta de aleación impecable. Agrego un detalle. Empresas de la competencia me ofrecían el trabajo con entrega en 7 días aprox. En full Detail me lo entregaron en 3 horas.', cuando: 'hace 1 mes', estrellas: '' },
      { autor: 'Nico Gonzajorquera', texto: 'Quiero destacar y recomendar el excelente servicio recibido. Dejé mi vehículo durante una semana y cumplieron con los plazos de entrega tal como se comprometieron. El trabajo fue muy profesional de principio a fin: excelente atención antes, durante y después del servicio, preocupación por los detalles y una muy buena relación precio-calidad. Y para rematar, ¡me entregaron el vehículo impeque! Limpio por dentro y por fuera, algo que sin duda se agradece y demuestra la preocupación por hacer bien las cosas. Si tuviera que poner una nota, sería un 10/10 sin dudarlo. ¡Totalmente recomendados! Da gusto encontrar talleres que trabajen con tanta seriedad, profesionalismo y compromiso.', cuando: 'hace 2 semanas', estrellas: '' },
      { autor: 'Luciano Torres', texto: 'Llague por Instagram a este lugar. Una experiencia espectacular. Eduardo se nota que es un tipo apasionado por lo que hace porque te explica detalles y te aconseja como si el auto fuera el suyo. Para que decir del servicio: de lujo. Sellado cerámico, pintura y PPF y mi auto quedó mejor que como lo fuí a buscar a la automotora. Gracias Eduardo', cuando: 'hace 1 mes', estrellas: '' },
    ],
  },
};
