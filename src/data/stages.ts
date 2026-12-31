import type { Lesson, Stage } from "@/types/content";

/*
 * DUMMY DATA. "La Pareja" and its first lesson use the text from the design.
 * All other lesson titles and text are samples to show how content will look.
 */

const LOREM =
  "Lorem ipsum dolor sit amet consectetur. Amet volutpat massa enim curabitur a faucibus feugiat id risus. Varius in suspendisse hendrerit vitae egestas scelerisque tempus sapien ultricies.";

const SAMPLE_ART = [
  "/images/guides/family-hands.png",
  "/images/guides/heart.png",
  "/images/guides/duck.png",
];

function toSlug(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function createLessons(
  titles: string[],
  overrides: Record<number, Partial<Lesson>> = {},
): Lesson[] {
  return titles.map((title, index) => ({
    slug: toSlug(title),
    number: index + 1,
    title,
    summary: LOREM,
    image: SAMPLE_ART[index % SAMPLE_ART.length],
    purpose: `Texto de ejemplo. Aquí se explicará el propósito de la lección «${title}» y lo que cada madre podrá poner en práctica en su hogar.`,
    keyPassage: [
      "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él. Proverbios 22:6.",
      LOREM,
    ],
    keyPoints: [
      "Primer punto de ejemplo para recordar de esta lección.",
      "Segundo punto de ejemplo, con una idea práctica para la semana.",
      "Tercer punto de ejemplo, con una pregunta para conversar en familia.",
    ],
    ...overrides[index + 1],
  }));
}

const coupleLessons = createLessons(
  [
    "Ausencia de un Cónyuge",
    "Salud del Hombre y Mujer Antes de Tratar de Concebir",
    "Anticonceptivos",
    "Tamaño de la Familia",
    "Sexualidad Sana",
    "Decisiones Importantes Antes de Concebir",
    "Diferencias Entre Hombres y Mujeres",
    "Comunicación Abierta",
    "Sanando Heridas del Pasado",
    "Romance y Carácter",
    "Unidad en la Crianza",
    "La Misión Sagrada de los Padres",
  ],
  {
    1: {
      image: "/images/guides/duck.png",
      purpose:
        "Que como padres reconozcamos la importancia del rol que desempeñamos y los efectos de este en nuestros hijos y hagamos planes para enmendar, si es necesario, alguna actitud negativa que haya provocado un trauma; los retos que como madres o padres solteros enfrentan ante la vida, economía, educación, vivienda, alimentación y cubrir la ausencia de uno de los padres y las posibles nanas. También veremos testimonios de hijos que crecieron con un solo padre o ambos, sus dificultades, retos y cómo superaron esa ausencia para salir airosos.",
      keyPassage: [
        "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él. Proverbios 22:6.",
        "Jocabed era mujer y esclava. Su destino en la vida era humilde y su carga pesada. Sin embargo, el mundo no ha recibido beneficios mayores mediante ninguna otra mujer, con excepción de María de Nazaret. Sabiendo que su hijo había de pasar pronto de su cuidado al de aquellos que no conocían a Dios, se esforzó con más fervor aún para unir su alma con el cielo. —La Educación, 58",
        "Trató de inculcarle la reverencia a Dios y el amor a la verdad y a la justicia, y oró fervorosamente que fuese preservado de toda influencia corruptora. Le mostró la insensatez y el pecado de la idolatría, y desde muy temprana edad le enseñó a postrarse y orar al Dios viviente, el único que podía oírle y ayudarle en toda emergencia. – {CV 80.3}",
        "La madre retuvo a Moisés tanto tiempo como pudo, pero se vio obligada a entregarlo cuando tenía como doce años de edad. De su humilde cabaña fue llevado al palacio real, y la hija de Faraón lo prohijó. Pero en Moisés no se borraron las impresiones que había recibido en su niñez. No podía olvidar las lecciones que aprendió junto a su madre. Le fueron un escudo contra el orgullo, la incredulidad y los vicios que florecían en medio del esplendor de la corte. – {CV 80.4}",
        "¡Cuán extensa en sus resultados fue la influencia de aquella sola mujer hebrea, a pesar de ser una esclava desterrada! Toda la vida de Moisés y la gran misión que cumplió como caudillo de Israel dan fe de la importancia de la obra de una madre piadosa. Ninguna otra tarea se puede igualar a ésta. En un grado sumo, la madre modela con sus manos el destino de sus hijos. Influye en las mentes y en los caracteres, y obra no sólo para el presente sino también para la eternidad. Siembra la semilla que germinará y dará fruto, ya sea para bien o para mal. La madre no tiene que pintar una forma bella sobre un lienzo, ni cincelarla en un mármol, sino que tiene que grabar la imagen divina en el alma humana... – {CV 80.5}",
        "Comprenda toda madre que su tiempo no tiene precio; su obra ha de probarse en el solemne día de la rendición de cuentas. Historia de los Patriarcas y Profetas, 249, 250. [Jueces 4:4,5] – {CV 80.6}",
        "Conflicto y Valor, 15 de Marzo",
      ],
      keyPoints: [
        "La situación de Jocabed siendo esclava podría crear un ambiente no óptimo para educar al niño.",
        "Al saber que su hijo estaría poco tiempo con ella se esmeró para educarlo y unirlo al cielo.",
        "¿Qué le enseñó? ¿Se preocupó por la adoración al Dios verdadero?",
        "La importancia de inculcar buenos principios a Moisés fue su gran misión, tal que no olvidaría lo aprendido nunca, aunque fue llevado a otro hogar en la adolescencia.",
      ],
    },
    2: { image: "/images/guides/heart.png" },
    3: { image: "/images/guides/contraceptives.png" },
    4: { image: "/images/guides/family-hands.png" },
  },
);

/** Sample introduction for the stages the design does not describe yet. */
function sampleDescription(topic: string) {
  return [
    `Texto de ejemplo. Esta sección acompaña a las madres ${topic}, con guías bíblicas y consejos prácticos para el día a día.`,
    LOREM,
  ];
}

export const stages: Stage[] = [
  {
    slug: "la-pareja",
    name: "La Pareja",
    image: "/images/stages/la-pareja.png",
    tintClass: "bg-stage-couple",
    headline: "Construyendo una Alianza Fuerte Centrada en Dios",
    description: [
      "Esta sección explora las múltiples dimensiones de un matrimonio saludable y unido, equipando a las parejas para crecer juntas física, mental, emocional y espiritualmente. Los temas incluyen cultivar una relación sexual sana, comprender la salud física y reproductiva, enfrentar desafíos como la ausencia de un cónyuge, y aprender a superar heridas del pasado. Las parejas recibirán orientación sobre la preparación para la paternidad, incluyendo planificación familiar, estrategias de crianza y desarrollo de unidad en la educación de los hijos.",
      "Al explorar las diferencias entre hombres y mujeres, fomentar la comunicación abierta y nutrir el romance y el carácter, se anima a las parejas a fortalecer su alianza. También se enfatiza el crecimiento espiritual, ayudando a los padres a comprender su misión sagrada de criar a los hijos para Dios, cultivar la confianza y practicar la paciencia, la compasión y el autocontrol.",
      "Esta sección está diseñada para preparar a las parejas para una vida matrimonial plena, permitiéndoles enfrentar desafíos, profundizar su vínculo y construir un hogar centrado en el amor, la fe y el apoyo mutuo.",
    ],
    lessons: coupleLessons,
  },
  {
    slug: "la-importancia-de-la-madre",
    name: "La Importancia de la Madre",
    image: "/images/stages/importancia-de-la-madre.png",
    tintClass: "bg-stage-mother",
    headline: "El Corazón del Hogar",
    description: sampleDescription("a descubrir el valor de su llamado"),
    lessons: createLessons([
      "El Llamado de la Madre", "Madres de la Biblia", "Tu Tiempo con Dios",
      "La Influencia de una Madre", "Cuidando tu Salud", "Orden en el Hogar",
      "La Paciencia Diaria", "Palabras que Edifican", "Descanso y Renovación",
      "Amistades que Fortalecen", "El Altar Familiar", "Una Herencia de Fe",
    ]),
  },
  {
    slug: "en-dulce-espera",
    name: "En Dulce Espera",
    image: "/images/stages/en-dulce-espera.png",
    tintClass: "bg-stage-expecting",
    headline: "Preparando el Corazón y el Hogar",
    description: sampleDescription("durante el embarazo"),
    lessons: createLessons([
      "Una Vida en Camino", "Alimentación en el Embarazo", "Emociones y Fe",
      "El Papel del Padre", "Orando por tu Bebé", "Preparando el Nido",
      "Descanso y Movimiento", "Preparación para el Parto", "Tu Red de Apoyo",
      "Los Primeros Días", "Lactancia: Primeros Pasos", "Dedicando al Bebé",
    ]),
  },
  {
    slug: "0-1-ano",
    name: "0-1 Año",
    image: "/images/stages/0-1-ano.png",
    tintClass: "bg-stage-baby",
    headline: "Los Primeros Lazos de Amor",
    description: sampleDescription("en el primer año del bebé"),
    lessons: createLessons([
      "El Vínculo con tu Bebé", "Rutinas de Sueño", "Lactancia y Nutrición",
      "El Llanto y sus Mensajes", "Canciones de Fe", "Primeros Alimentos",
      "Jugar es Aprender", "Cuidando a Mamá", "Papá También Participa",
      "Un Hogar Seguro", "Primeras Palabras", "Celebrando el Primer Año",
    ]),
  },
  {
    slug: "1-3-anos",
    name: "1-3 Años",
    image: "/images/stages/1-3-anos.png",
    tintClass: "bg-stage-toddler",
    headline: "Sembrando las Primeras Semillas",
    description: sampleDescription("cuando sus hijos dan los primeros pasos"),
    lessons: createLessons([
      "Primeros Pasos", "Límites con Amor", "Las Rabietas",
      "Hábitos Sencillos", "Historias Bíblicas", "Aprender a Obedecer",
      "Dejando el Pañal", "Comer en Familia", "El Juego Creativo",
      "Compartir con Otros", "La Naturaleza Enseña", "Oraciones Pequeñas",
    ]),
  },
  {
    slug: "4-6-anos",
    name: "4-6 Años",
    image: "/images/stages/4-6-anos.png",
    tintClass: "bg-stage-preschool",
    headline: "Curiosidad que Lleva a Dios",
    description: sampleDescription("en la edad de las preguntas"),
    lessons: createLessons([
      "La Edad de los Porqués", "Preparados para la Escuela", "Ayudar en Casa",
      "Decir la Verdad", "Manejar el Enojo", "Hermanos y Amigos",
      "El Sábado en Familia", "Pantallas con Medida", "Gratitud Diaria",
      "Miedos Nocturnos", "Amor por la Lectura", "Jesús, mi Amigo",
    ]),
  },
  {
    slug: "7-9-anos",
    name: "7-9 Años",
    image: "/images/stages/7-9-anos.png",
    tintClass: "bg-stage-child",
    headline: "Formando el Carácter",
    description: sampleDescription("en los años de escuela"),
    lessons: createLessons([
      "Formando el Carácter", "Responsabilidades en Casa", "Buenos Amigos",
      "Estudio con Propósito", "El Valor del Trabajo", "Perdonar y Pedir Perdón",
      "Ahorrar y Dar", "Cuidar el Cuerpo", "Uso de la Tecnología",
      "Servir a Otros", "Estudio Bíblico Personal", "Descubriendo sus Talentos",
    ]),
  },
  {
    slug: "10-14-anos",
    name: "10-14 Años",
    image: "/images/stages/10-14-anos.png",
    tintClass: "bg-stage-preteen",
    headline: "Acompañando los Cambios",
    description: sampleDescription("en la etapa de los grandes cambios"),
    lessons: createLessons([
      "Cambios en el Cuerpo", "Identidad en Cristo", "Escuchar sin Juzgar",
      "Presión de Grupo", "Redes Sociales", "Emociones Intensas",
      "Confianza Mutua", "Pureza y Respeto", "Metas y Disciplina",
      "Dudas de Fe", "Vida Práctica", "Decisión de Seguir a Jesús",
    ]),
  },
  {
    slug: "15-19-anos",
    name: "15-19 Años",
    image: "/images/stages/15-19-anos.png",
    tintClass: "bg-stage-teen",
    headline: "Preparados para Volar",
    description: sampleDescription("mientras sus hijos ganan independencia"),
    lessons: createLessons([
      "Libertad con Responsabilidad", "Vocación y Propósito", "Noviazgo Cristiano",
      "Manejo del Dinero", "Fe Propia", "Conversaciones Difíciles",
      "Salud Mental", "Primer Trabajo", "Liderazgo y Servicio",
      "Elegir Bien las Amistades", "Preparación para el Hogar", "Dejar Ir con Confianza",
    ]),
  },
  {
    slug: "mujer-adulta",
    name: "Mujer Adulta 20+",
    image: "/images/stages/mujer-adulta.png",
    tintClass: "bg-stage-adult",
    headline: "Sabiduría que Permanece",
    description: sampleDescription("con hijos adultos y nuevas etapas"),
    lessons: createLessons([
      "Una Nueva Etapa", "Relación con Hijos Adultos", "Ser Suegra con Gracia",
      "El Gozo de Ser Abuela", "Mentoras del Reino", "Salud en la Madurez",
      "Redescubrir el Matrimonio", "Enfrentar el Nido Vacío", "Duelo y Esperanza",
      "Servicio en la Iglesia", "Contar tu Testimonio", "Un Legado Eterno",
    ]),
  },
];

export function findStage(slug: string) {
  return stages.find((stage) => stage.slug === slug);
}

export function findLesson(stageSlug: string, lessonSlug: string) {
  return findStage(stageSlug)?.lessons.find(({ slug }) => slug === lessonSlug);
}

export function lessonPath(stageSlug: string, lessonSlug: string) {
  return `/guias/${stageSlug}/${lessonSlug}`;
}
