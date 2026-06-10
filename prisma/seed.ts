import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Borrando datos anteriores...");
  await prisma.result.deleteMany();
  await prisma.response.deleteMany();
  await prisma.surveySession.deleteMany();
  await prisma.option.deleteMany();
  await prisma.question.deleteMany();
  await prisma.source.deleteMany();

  console.log("Insertando preguntas y opciones...");

  const questions = [
    // ── ECONOMÍA (5 preguntas) ──────────────────────────────────────────────
    {
      order: 1,
      text: "¿Qué orientación debe tener la política fiscal del próximo gobierno?",
      context: "Colombia recauda cerca del 14% del PIB en impuestos, uno de los niveles más bajos de América Latina. El debate es si ampliar el recaudo tributario y el gasto público o reducir el tamaño del Estado y las cargas fiscales para estimular la inversión privada.",
      area: "economia" as const,
      options: [
        {
          order: 1,
          text: "Reducir el aparato estatal en un 30–40%, fusionar entidades y crear zonas económicas especiales con exenciones tributarias para atraer inversión",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "El programa de Cepeda propone ampliar el gasto social y reformar la tributación en sentido progresivo, no reducir el Estado.",
          espriellaExplanation: "El programa 'Patria Milagro' de De la Espriella propone reducir el Estado en un 40%, fusionar ministerios y crear zonas con beneficios fiscales para atraer inversión privada.",
        },
        {
          order: 2,
          text: "Mejorar la eficiencia del gasto público actual sin cambios estructurales en el tamaño del Estado ni en las tasas impositivas",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone reformas tributarias progresivas más ambiciosas que la simple optimización del gasto.",
          espriellaExplanation: "De la Espriella comparte el objetivo de eficiencia, aunque propone reducciones estructurales más profundas.",
        },
        {
          order: 3,
          text: "Ampliar la tributación sobre grandes patrimonios y rentas del capital para financiar más y mejores servicios públicos",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "El programa de Cepeda ('El poder de la verdad') propone una reforma tributaria progresiva que aumente la carga sobre la riqueza acumulada y las rentas del capital.",
          espriellaExplanation: "De la Espriella se opone a aumentar la tributación; su plan se orienta a reducir impuestos para atraer inversión.",
        },
        {
          order: 4,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
      ],
    },
    {
      order: 2,
      text: "¿Quién debe prestar los servicios de agua, energía y telecomunicaciones en Colombia?",
      context: "En zonas rurales y periféricas, el sector privado no siempre llega porque no encuentra rentabilidad. La discusión es sobre el rol del Estado como prestador directo, como regulador o como financiador de estos servicios esenciales.",
      area: "economia" as const,
      options: [
        {
          order: 1,
          text: "El Estado debe poder prestar directamente estos servicios en zonas donde el mercado privado no llega o es ineficiente",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende un Estado fuerte como garante y prestador directo de servicios esenciales, especialmente en territorios excluidos.",
          espriellaExplanation: "De la Espriella prefiere que la operación sea privada bajo regulación, y reduce la intervención directa del Estado.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "La operación privada bajo regulación básica garantiza mejor calidad y eficiencia que la gestión estatal directa",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda no apoya la privatización de servicios esenciales como solución general.",
          espriellaExplanation: "El plan de De la Espriella favorece la iniciativa privada con regulación mínima del Estado en la prestación de servicios.",
        },
        {
          order: 4,
          text: "El Estado regula y financia; la prestación puede ser pública o privada según la región y los resultados obtenidos",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda acepta la gestión privada bajo supervisión estatal estricta, aunque prefiere mayor presencia pública.",
          espriellaExplanation: "De la Espriella acepta la regulación básica y la participación pública en zonas donde el mercado falla.",
        },
      ],
    },
    {
      order: 3,
      text: "¿Qué estrategia prefiere para reducir la pobreza en Colombia?",
      context: "Cerca del 36% de los colombianos vive en situación de pobreza. Las propuestas van desde ampliar transferencias directas (como Renta Ciudadana o Colombia Mayor) hasta fomentar el crecimiento económico al 7% anual como mecanismo redistribuidor.",
      area: "economia" as const,
      options: [
        {
          order: 1,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 2,
          text: "Estimular el crecimiento económico al 7% anual mediante inversión privada, reducción de trámites y apertura a nuevos mercados",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda no rechaza el crecimiento pero propone estrategias redistributivas estructurales más directas.",
          espriellaExplanation: "De la Espriella propone crecer al 7% anual (como Corea del Sur y Singapur) como principal motor de reducción de la pobreza.",
        },
        {
          order: 3,
          text: "Ampliar programas de transferencias directas como Colombia Mayor y Renta Ciudadana, junto con la reforma agraria y el acceso a crédito",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone ampliar Colombia Mayor a 5 millones de beneficiarios, crear el Banco del Pueblo y extender la Renta Ciudadana.",
          espriellaExplanation: "De la Espriella no prioriza las transferencias directas; prefiere el empleo como vía para superar la pobreza.",
        },
        {
          order: 4,
          text: "Focalizar mejor los subsidios existentes y mejorar la eficiencia del gasto sin crear nuevos programas de transferencias",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda va más allá de la eficiencia: propone ampliar la cobertura de los programas sociales.",
          espriellaExplanation: "De la Espriella prefiere racionalizar el gasto social existente antes de crear nuevos programas.",
        },
      ],
    },
    {
      order: 4,
      text: "¿Cómo debe Colombia gestionar sus acuerdos comerciales con otros países?",
      context: "Colombia tiene más de 17 Tratados de Libre Comercio (TLC) vigentes. Sus defensores señalan que abren mercados a productos nacionales; sus críticos sostienen que han afectado al agro y la industria locales al competir con bienes subsidiados del exterior.",
      area: "economia" as const,
      options: [
        {
          order: 1,
          text: "Mantener los acuerdos vigentes y ajustarlos puntualmente donde haya daños demostrables en sectores específicos",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda acepta revisiones caso a caso, aunque ha cuestionado varios TLC por su impacto en el agro.",
          espriellaExplanation: "De la Espriella defiende el libre comercio y acepta ajustes puntuales sin cuestionar el principio.",
        },
        {
          order: 2,
          text: "Revisar y renegociar los TLC que hayan tenido impactos negativos en el agro y la industria nacional",
          cepedaScore: 2, espriellaScore: 0, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "El programa de Cepeda propone revisar los TLC que perjudican la producción nacional, especialmente agrícola.",
          espriellaExplanation: "De la Espriella no ha liderado esta agenda; su visión es más favorable a la apertura comercial.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Profundizar los acuerdos comerciales existentes y buscar nuevos TLC que amplíen las exportaciones colombianas",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda rechaza el libre comercio irrestricto como solución para el desarrollo.",
          espriellaExplanation: "De la Espriella defiende la apertura comercial como motor del crecimiento económico y las exportaciones.",
        },
      ],
    },
    {
      order: 5,
      text: "¿Qué papel deben tener el petróleo y el carbón en la economía colombiana?",
      context: "Los combustibles fósiles representan cerca del 40% de las exportaciones colombianas. Mantener su extracción garantiza ingresos fiscales; detener nuevas concesiones aceleraría la diversificación económica pero implicaría menores ingresos en el corto y mediano plazo.",
      area: "economia" as const,
      options: [
        {
          order: 1,
          text: "Ampliar la exploración y explotación de petróleo y gas como base de la estabilidad fiscal y el financiamiento de servicios sociales",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone la transición energética y dejar los combustibles fósiles en el subsuelo en el mediano plazo.",
          espriellaExplanation: "De la Espriella defiende la continuación y ampliación de la explotación de hidrocarburos como pilar económico.",
        },
        {
          order: 2,
          text: "Detener nuevas concesiones de exploración y acelerar la transición hacia fuentes de energía renovable",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda incluye la aceleración de la transición energética como eje de su revolución agraria y ambiental.",
          espriellaExplanation: "De la Espriella se opone firmemente a detener la exploración de hidrocarburos por su impacto en los ingresos del país.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Mantener las concesiones actuales sin abrir nuevas, mientras se desarrollan gradualmente fuentes alternativas de energía",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda prefiere ir más lejos: frenar nuevas concesiones y acelerar la transición.",
          espriellaExplanation: "De la Espriella acepta la diversificación gradual pero sin renunciar a la explotación de hidrocarburos.",
        },
      ],
    },

    // ── SALUD (4 preguntas) ─────────────────────────────────────────────────
    {
      order: 6,
      text: "¿Cómo debe organizarse la prestación de servicios de salud en Colombia?",
      context: "Las EPS son empresas que intermedian entre el Estado, los usuarios y los hospitales. Para algunos, son gestoras eficientes; para otros, generan costos innecesarios y han protagonizado escándalos de corrupción y mala atención. El debate es sobre el modelo ideal de organización del sistema.",
      area: "salud" as const,
      options: [
        {
          order: 1,
          text: "Reformar el sistema estabilizando su financiamiento, liquidando las EPS que no cumplan estándares técnicos y fortaleciendo alianzas público-privadas",
          cepedaScore: 0, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda va más allá: propone eliminar la intermediación de las EPS, no solo reformarlas.",
          espriellaExplanation: "El plan de De la Espriella destina 10 billones de pesos a estabilizar el sistema en los primeros 90 días, con alianzas público-privadas y liquidación de EPS que no cumplan criterios técnicos.",
        },
        {
          order: 2,
          text: "Fortalecer la regulación del sistema actual, con mayor control sobre las EPS, sin cambiar el modelo de intermediación",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda acepta reformas intermedias pero defiende una transformación más profunda del sistema.",
          espriellaExplanation: "De la Espriella apoya mayor regulación aunque con participación del sector privado en la operación.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Eliminar la intermediación de las EPS y construir una red hospitalaria pública como eje central del sistema",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone avanzar hacia un sistema universal sin intermediación comercial, con la red hospitalaria pública como columna vertebral.",
          espriellaExplanation: "De la Espriella defiende la participación del sector privado en el sistema de salud y no eliminar la intermediación.",
        },
      ],
    },
    {
      order: 7,
      text: "¿Cómo debe garantizarse el acceso a medicamentos esenciales en Colombia?",
      context: "Colombia tiene uno de los precios de medicamentos más altos de América Latina. Regular los precios puede mejorar el acceso universal pero reduce los incentivos de la industria para invertir; dejar los precios al mercado puede mantener la competencia pero no garantiza acceso para quienes menos tienen.",
      area: "salud" as const,
      options: [
        {
          order: 1,
          text: "La competencia entre laboratorios y la libre importación son el mecanismo más eficiente para regular los precios de medicamentos",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda no confía en el mercado como regulador suficiente de medicamentos esenciales.",
          espriellaExplanation: "De la Espriella favorece la competencia de mercado y la reducción de barreras de importación como mecanismo para abaratar medicamentos.",
        },
        {
          order: 2,
          text: "El Estado debe regular directamente los precios de los medicamentos esenciales para garantizar su acceso universal",
          cepedaScore: 2, espriellaScore: 0, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha defendido el control estatal de precios de medicamentos como política de salud pública para garantizar el acceso.",
          espriellaExplanation: "De la Espriella no ha liderado esta agenda, aunque tampoco se ha opuesto frontalmente en todos los casos.",
        },
        {
          order: 3,
          text: "Regular los precios solo en medicamentos de altísimo costo o para enfermedades huérfanas, y dejar los demás a la dinámica del mercado",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda acepta la regulación focalizada como mínimo, aunque prefiere cobertura más amplia.",
          espriellaExplanation: "De la Espriella puede aceptar regulación en casos extremos donde el mercado claramente falla.",
        },
        {
          order: 4,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
      ],
    },
    {
      order: 8,
      text: "¿Cuál debe ser el enfoque principal del sistema de salud colombiano?",
      context: "Invertir en salud preventiva (nutrición, deporte, detección temprana) puede reducir la carga del sistema a largo plazo. El fortalecimiento de la atención comunitaria y domiciliaria acerca el sistema a las personas; las alianzas público-privadas pueden mejorar la capacidad instalada sin nueva deuda pública.",
      area: "salud" as const,
      options: [
        {
          order: 1,
          text: "Construir un sistema de atención integral con énfasis en la comunidad, la atención domiciliaria y la salud mental como derecho universal",
          cepedaScore: 2, espriellaScore: 0, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "El programa de Cepeda propone un enfoque integral que incluye salud mental, interculturalidad y atención comunitaria como ejes del sistema.",
          espriellaExplanation: "De la Espriella apoya el enfoque comunitario pero no lo plantea como eje central de su propuesta de salud.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "Fortalecer el sistema con mayor eficiencia en el gasto y mejora de la capacidad instalada de hospitales públicos y privados",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda incluye la modernización hospitalaria como parte de su propuesta, junto con cambios más estructurales.",
          espriellaExplanation: "De la Espriella propone modernizar la infraestructura hospitalaria a través de alianzas público-privadas.",
        },
        {
          order: 4,
          text: "Priorizar la salud preventiva con base en nutrición, deporte y estilos de vida, apoyada en alianzas público-privadas para ampliar la cobertura",
          cepedaScore: 0, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda también valora la prevención, pero su énfasis está en la transformación estructural del sistema.",
          espriellaExplanation: "El programa de De la Espriella destaca la prevención basada en nutrición y deporte como eje de la política de salud pública.",
        },
      ],
    },
    {
      order: 9,
      text: "¿Cuál debe ser la política del Estado colombiano sobre el acceso al aborto?",
      context: "Desde 2022, la Corte Constitucional permite la interrupción voluntaria del embarazo hasta la semana 24. Este fallo sigue dividiendo a la sociedad: para unos es un avance en derechos reproductivos; para otros, es una decisión que debe ser revisada o revertida.",
      area: "salud" as const,
      options: [
        {
          order: 1,
          text: "El Estado debe buscar limitar o revertir el fallo de 2022 y establecer una política de protección de la vida desde la concepción",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende los derechos reproductivos como derechos fundamentales y no apoya revertir el fallo.",
          espriellaExplanation: "De la Espriella se define como provida y ha declarado que buscaría revertir o limitar la decisión de la Corte Constitucional de 2022.",
        },
        {
          order: 2,
          text: "Mantener el marco legal actual establecido por la Corte Constitucional, sin ampliarlo ni reducirlo",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya ir más allá del marco actual en materia de derechos reproductivos.",
          espriellaExplanation: "Algunos sectores conservadores aceptan el marco jurisprudencial actual como piso mínimo.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "El Estado debe garantizar el acceso a los derechos reproductivos y ampliar la cobertura del sistema de salud para este servicio",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha defendido los derechos reproductivos como parte de los derechos fundamentales de las mujeres.",
          espriellaExplanation: "De la Espriella se opone a ampliar el acceso al aborto y ha hecho de este punto un eje de su campaña.",
        },
      ],
    },

    // ── EDUCACIÓN (4 preguntas) ─────────────────────────────────────────────
    {
      order: 10,
      text: "¿Cómo debe financiarse el acceso a la educación superior en Colombia?",
      context: "Las matrículas en universidades públicas se calculan según el estrato socioeconómico. El debate es si la gratuidad total elimina las barreras de acceso de forma más efectiva o si los sistemas de vouchers, créditos blandos y apoyos directos a los estudiantes son más eficientes.",
      area: "educacion" as const,
      options: [
        {
          order: 1,
          text: "La educación pública universitaria debe ser completamente gratuita y financiada por el Estado para todos los estudiantes",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende la gratuidad total de la educación superior pública como condición para la igualdad de oportunidades.",
          espriellaExplanation: "De la Espriella considera inviable la gratuidad total y propone créditos blandos y apoyos focalizados.",
        },
        {
          order: 2,
          text: "El Estado debe implementar vouchers y créditos blandos para que los estudiantes elijan libremente la institución educativa más adecuada",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda se opone al sistema de vouchers porque considera que debilita la educación pública.",
          espriellaExplanation: "El plan de De la Espriella propone vouchers y créditos de mérito para que las familias elijan entre instituciones públicas y privadas.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "El Estado debe dar apoyos económicos directos a estudiantes de estratos bajos para garantizar su permanencia en la universidad pública",
          cepedaScore: 1, espriellaScore: 0, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone el programa 'Te pagamos por estudiar' como puente hacia la gratuidad total.",
          espriellaExplanation: "De la Espriella acepta apoyos focalizados, aunque su énfasis está en el sistema de créditos y vouchers.",
        },
      ],
    },
    {
      order: 11,
      text: "¿Cuál debe ser la prioridad para mejorar la educación básica pública en Colombia?",
      context: "Los resultados de las pruebas PISA y Saber muestran que la mayoría de los estudiantes colombianos no alcanza niveles mínimos de comprensión lectora y matemáticas. El debate es si el problema es principalmente de presupuesto, de modelo pedagógico o de conexión con el mercado laboral.",
      area: "educacion" as const,
      options: [
        {
          order: 1,
          text: "Reformar el modelo pedagógico para conectar la educación con el mercado laboral y las competencias que demanda el sector productivo",
          cepedaScore: 0, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda prioriza el aumento del presupuesto y la cobertura en zonas excluidas, no solo la conexión con el mercado laboral.",
          espriellaExplanation: "El plan de De la Espriella propone una educación más internacional y conectada con el sector productivo, con énfasis en competencias técnicas.",
        },
        {
          order: 2,
          text: "Aumentar el presupuesto educativo con prioridad en cobertura rural, salarios docentes y expansión de universidades a territorios históricamente excluidos",
          cepedaScore: 2, espriellaScore: 1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone expandir la cobertura rural de la educación básica y superior como parte de su revolución social.",
          espriellaExplanation: "De la Espriella también apoya más inversión en educación, aunque con un énfasis diferente en eficiencia y productividad.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Combinar mayor inversión en educación básica con reforma pedagógica y mejores mecanismos de evaluación a docentes y directivos",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya tanto el aumento de inversión como la mejora de la calidad pedagógica.",
          espriellaExplanation: "De la Espriella también defiende una combinación de inversión y reforma del modelo.",
        },
      ],
    },
    {
      order: 12,
      text: "¿Debe el currículo oficial de la educación pública colombiana incluir contenidos religiosos?",
      context: "Muchos colegios públicos tienen convenios históricos con entidades religiosas. La Constitución de 1991 establece la libertad de cultos y el Estado laico, pero también reconoce la diversidad cultural y el papel histórico de las iglesias en la educación colombiana.",
      area: "educacion" as const,
      options: [
        {
          order: 1,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 2,
          text: "La formación en valores religiosos hace parte de la identidad cultural colombiana y debe mantenerse en el currículo oficial",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende el laicismo educativo como condición de igualdad para estudiantes de todas las creencias.",
          espriellaExplanation: "De la Espriella defiende la educación en valores católicos como parte de la identidad y la formación ciudadana en Colombia.",
        },
        {
          order: 3,
          text: "El currículo puede incluir diversidad de creencias y ética cívica como cultura general, sin adoctrinamiento en ninguna doctrina",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda acepta la educación sobre diversidad religiosa como cultura general.",
          espriellaExplanation: "De la Espriella puede aceptar un enfoque de diversidad cultural que incluya valores religiosos.",
        },
        {
          order: 4,
          text: "El currículo de la educación pública debe ser completamente laico, sin contenidos de ninguna doctrina religiosa en particular",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha defendido el laicismo educativo como principio de igualdad y libertad de conciencia para todos los estudiantes.",
          espriellaExplanation: "De la Espriella se opone al laicismo estricto y defiende el lugar de la religión en la formación pública.",
        },
      ],
    },
    {
      order: 13,
      text: "¿Debe el Estado financiar con recursos públicos la educación en colegios privados?",
      context: "Un sistema de vouchers o subsidio a la demanda educativa entrega recursos directamente a las familias para que elijan el colegio de su preferencia, público o privado. Sus defensores argumentan que genera competencia y mejora la calidad; sus críticos señalan que reduce la inversión en el sistema público.",
      area: "educacion" as const,
      options: [
        {
          order: 1,
          text: "El Estado debe implementar un sistema de vouchers para que las familias elijan libremente entre colegios públicos y privados",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda se opone a que los recursos públicos financien la educación privada de élite a través de vouchers.",
          espriellaExplanation: "De la Espriella defiende el subsidio a la demanda como herramienta de libre elección educativa y competencia entre instituciones.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "Los recursos públicos deben destinarse exclusivamente a fortalecer la red de colegios públicos del país",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende que el gasto público en educación debe ir exclusivamente a fortalecer las instituciones públicas.",
          espriellaExplanation: "De la Espriella rechaza esta restricción y promueve la competencia entre instituciones con recursos públicos.",
        },
        {
          order: 4,
          text: "El Estado puede financiar colegios privados que atiendan principalmente a estudiantes de estratos bajos, con estándares de calidad claros",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda acepta subsidios a privados con enfoque social como posición intermedia.",
          espriellaExplanation: "De la Espriella acepta vincular los recursos a la cobertura de sectores vulnerables con criterios de mérito.",
        },
      ],
    },

    // ── SEGURIDAD (4 preguntas) ─────────────────────────────────────────────
    {
      order: 14,
      text: "¿Cuál debe ser la política del Estado frente a los grupos armados ilegales activos en Colombia?",
      context: "Colombia tiene actualmente el ELN, disidencias de las FARC (EMC y Segunda Marquetalia) y otras organizaciones criminales activas en diversas regiones. El debate es si el camino es la negociación política, la presión militar o una combinación de ambas con condiciones.",
      area: "seguridad" as const,
      options: [
        {
          order: 1,
          text: "Cerrar todas las mesas de diálogo y aplicar máxima presión militar, policial y judicial sobre los grupos armados ilegales",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende los procesos de paz como vía más efectiva y menos costosa para reducir la violencia.",
          espriellaExplanation: "El plan de De la Espriella propone poner fin a la 'Paz Total' y no negociar con grupos que considera puramente criminales; el camino es el sometimiento a la justicia.",
        },
        {
          order: 2,
          text: "Retomar los diálogos de paz con el ELN y evaluar caso a caso los demás grupos según su voluntad de paz y compromiso de no repetición",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha declarado que retomará los diálogos con el ELN y evaluará individualmente a los demás grupos según su compromiso con la paz.",
          espriellaExplanation: "De la Espriella rechaza cualquier negociación política con el ELN y otros grupos armados.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Aplicar presión militar como primera opción, con posibilidad de negociación solo para grupos que demuestren voluntad real y ofrezcan garantías verificables",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda prioriza el diálogo sobre la presión militar como estrategia principal.",
          espriellaExplanation: "De la Espriella puede aceptar esta postura, aunque en la práctica su plan apuesta principalmente por la vía coercitiva.",
        },
      ],
    },
    {
      order: 15,
      text: "¿Cuál debe ser el enfoque de Colombia frente al narcotráfico y los cultivos de coca?",
      context: "Colombia es el principal productor de cocaína del mundo. Las estrategias históricas (fumigación, extradición, interdicción) han tenido resultados limitados. Hay debate sobre si el foco debe estar en destruir cultivos, en el desarrollo social de las comunidades cocaleras o en desmantelar el capital del narcotráfico.",
      area: "seguridad" as const,
      options: [
        {
          order: 1,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 2,
          text: "Destruir los cultivos de coca con fumigación aérea, extradición exprés y extinción de dominio acelerada sobre bienes del narco",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda cuestiona la fumigación aérea y la extradición como eje de la política antidrogas por sus efectos sobre las comunidades.",
          espriellaExplanation: "El plan de De la Espriella propone destruir las 330.000 hectáreas de coca con fumigación aérea, erradicación manual y extradición como herramientas principales.",
        },
        {
          order: 3,
          text: "Combinar erradicación concertada con sustitución voluntaria de cultivos, inversión social y persecución judicial al capital del narcotráfico",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya la sustitución concertada y el desarrollo social como estrategia complementaria.",
          espriellaExplanation: "De la Espriella acepta la sustitución como complemento, aunque su énfasis está en la erradicación forzada.",
        },
        {
          order: 4,
          text: "Priorizar el desarrollo social y la transformación económica de las comunidades cocaleras como base de la estrategia antidrogas",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone atacar las causas estructurales del narcotráfico mediante inversión social y alternativas productivas para las comunidades cocaleras.",
          espriellaExplanation: "De la Espriella no prioriza este enfoque social; su eje es la erradicación forzada y la persecución penal.",
        },
      ],
    },
    {
      order: 16,
      text: "¿Qué posición debe tener Colombia frente a la legalización del cannabis?",
      context: "Colombia es uno de los mayores productores de cannabis medicinal del mundo. El debate sobre la legalización del uso recreativo incluye argumentos sobre reducción del narcotráfico, impacto en la salud pública, ingresos fiscales y despenalización de consumidores.",
      area: "seguridad" as const,
      options: [
        {
          order: 1,
          text: "Solo permitir el cannabis medicinal con control estricto; mantener la prohibición del uso recreativo",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya el uso medicinal pero también la legalización del uso recreativo regulado.",
          espriellaExplanation: "De la Espriella puede aceptar el uso medicinal con regulación estricta, pero se opone a la legalización recreativa.",
        },
        {
          order: 2,
          text: "La prohibición del cannabis es necesaria para proteger la salud pública y la convivencia social",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda rechaza el prohibicionismo del cannabis por considerarlo una política fallida.",
          espriellaExplanation: "De la Espriella defiende la prohibición del uso recreativo de marihuana como política de salud y seguridad pública.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "La legalización y regulación estatal del cannabis puede reducir el narcotráfico y proteger mejor la salud pública",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha apoyado la regulación del cannabis como política de salud pública y reducción del poder del narcotráfico.",
          espriellaExplanation: "De la Espriella se ha opuesto a la legalización de la marihuana por razones de salud y seguridad.",
        },
      ],
    },
    {
      order: 17,
      text: "¿Cómo debe el Estado abordar los casos de violaciones a derechos humanos por parte de la fuerza pública?",
      context: "Los 'falsos positivos' —ejecuciones extrajudiciales presentadas como bajas en combate— suman más de 6.400 casos documentados ante la Jurisdicción Especial para la Paz. El debate es cómo garantizar la rendición de cuentas sin afectar la moral y la capacidad operativa de las fuerzas militares.",
      area: "seguridad" as const,
      options: [
        {
          order: 1,
          text: "Fortalecer los mecanismos de control independientes, garantizar el cumplimiento de las sentencias de la JEP y sancionar efectivamente los abusos",
          cepedaScore: 2, espriellaScore: 0, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha sido uno de los principales impulsores de la rendición de cuentas de las fuerzas militares y del cumplimiento de las sentencias de la JEP.",
          espriellaExplanation: "De la Espriella no ha liderado esta causa; tiene posiciones más ambivalentes sobre la JEP.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "Investigar los casos con garantías del debido proceso, sin que los procedimientos judiciales afecten la operatividad de las fuerzas de seguridad",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya la investigación efectiva sin comprometer la operatividad legítima del Estado.",
          espriellaExplanation: "De la Espriella acepta investigaciones con garantías del debido proceso para los miembros de la fuerza pública.",
        },
        {
          order: 4,
          text: "Revisar los mecanismos de control para que no afecten la moral institucional ni la capacidad de acción de las fuerzas armadas",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda rechaza anteponer la moral institucional a la rendición de cuentas por violaciones a derechos humanos.",
          espriellaExplanation: "De la Espriella ha defendido la moral y el honor de las fuerzas armadas y ha cuestionado algunos mecanismos de control como la JEP.",
        },
      ],
    },

    // ── ESTADO (5 preguntas) ────────────────────────────────────────────────
    {
      order: 18,
      text: "¿Qué tan grande y activo debe ser el Estado colombiano?",
      context: "Colombia tiene más de 200 entidades públicas y un gasto estatal de cerca del 30% del PIB. El debate central es si el Estado debe expandir su presencia para garantizar derechos en salud, educación y seguridad, o debe reducirse para ganar eficiencia y liberar recursos a la iniciativa privada.",
      area: "estado" as const,
      options: [
        {
          order: 1,
          text: "Mejorar la eficiencia del Estado actual sin cambios estructurales en su tamaño; el problema es la gestión, no el volumen",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone ampliar el Estado para garantizar más derechos, no solo mejorar la eficiencia.",
          espriellaExplanation: "De la Espriella comparte el énfasis en eficiencia, aunque su propuesta va más allá con la reducción del 40%.",
        },
        {
          order: 2,
          text: "Reducir el Estado al menos en un 40% mediante la fusión de ministerios, entidades y la eliminación de cargos innecesarios",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda no apoya la reducción drástica del Estado; propone fortalecerlo para garantizar derechos.",
          espriellaExplanation: "El plan de De la Espriella propone reducir el aparato estatal en un 40% para ahorrar entre 25 y 30 billones de pesos anuales.",
        },
        {
          order: 3,
          text: "Fortalecer el Estado para que pueda garantizar derechos básicos en todo el territorio nacional, especialmente en zonas históricamente excluidas",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "El programa de Cepeda propone un Estado más fuerte como garantía de derechos sociales y presencia territorial en zonas excluidas.",
          espriellaExplanation: "De la Espriella considera que el Estado grande es ineficiente y prefiere que la iniciativa privada cubra estos espacios.",
        },
        {
          order: 4,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
      ],
    },
    {
      order: 19,
      text: "¿Cuál debe ser la relación entre el Estado colombiano y las instituciones religiosas?",
      context: "La Constitución de 1991 establece la libertad de cultos y la separación entre Iglesia y Estado, pero en la práctica subsisten vínculos en educación, salud y cultura. El debate es si las decisiones de política pública deben basarse exclusivamente en derechos y evidencia, o si los valores religiosos también deben orientarlas.",
      area: "estado" as const,
      options: [
        {
          order: 1,
          text: "Los valores y tradiciones religiosas de la mayoría colombiana deben orientar algunas decisiones del Estado en materia de familia, educación y cultura",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende el laicismo del Estado como condición para la igualdad de todos los ciudadanos sin importar su fe.",
          espriellaExplanation: "De la Espriella posiciona su campaña como una 'batalla espiritual' y defiende la fe y los valores religiosos como pilares del Estado.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "El Estado debe respetar la libertad religiosa de los ciudadanos, pero sus decisiones de política pública deben basarse en derechos, ciencia y evidencia",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya una separación más clara y formal entre las instituciones religiosas y las decisiones de Estado.",
          espriellaExplanation: "De la Espriella puede aceptar este equilibrio, aunque en la práctica integra los valores religiosos en su agenda política.",
        },
        {
          order: 4,
          text: "Las políticas públicas deben basarse en derechos y evidencia, con una separación clara entre las instituciones religiosas y el Estado",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha defendido el laicismo del Estado como garantía de igualdad para ciudadanos de todas las creencias.",
          espriellaExplanation: "De la Espriella rechaza el laicismo estricto y defiende la presencia de los valores religiosos en la orientación del Estado.",
        },
      ],
    },
    {
      order: 20,
      text: "¿Cómo debe el próximo gobierno atacar la corrupción en Colombia?",
      context: "La corrupción genera pérdidas estimadas en más de 50 billones de pesos anuales. Los entes de control actuales (Contraloría, Procuraduría, Fiscalía) han sido cuestionados por su efectividad e independencia. El debate es si el problema es de diseño institucional, de voluntad política o de recursos.",
      area: "estado" as const,
      options: [
        {
          order: 1,
          text: "Fortalecer la autonomía e independencia de los entes de control existentes y crear una fiscalía anticorrupción con recursos suficientes",
          cepedaScore: 2, espriellaScore: 1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha sido uno de los políticos colombianos más activos en denuncias de corrupción y en la defensa de entes de control independientes.",
          espriellaExplanation: "De la Espriella también ha declarado que la anticorrupción será una prioridad, aunque con un enfoque diferente.",
        },
        {
          order: 2,
          text: "Crear un Bloque de Búsqueda contra la Corrupción, coordinado directamente por la Presidencia, con inteligencia financiera y policial judicial",
          cepedaScore: 0, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda prefiere que los entes de control sean independientes del ejecutivo, no coordinados desde la Presidencia.",
          espriellaExplanation: "El plan de De la Espriella propone un 'Bloque de Búsqueda contra la Corrupción' coordinado por el Presidente, con uso de inteligencia y policía judicial.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Reformar y modernizar los entes de control actuales para hacerlos más ágiles y eficientes, sin crear nuevas entidades",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya la reforma de los entes de control como parte de una agenda más amplia de transparencia.",
          espriellaExplanation: "De la Espriella acepta la modernización de los entes existentes como complemento a sus otras medidas.",
        },
      ],
    },
    {
      order: 21,
      text: "¿Qué debe hacerse con la Jurisdicción Especial para la Paz (JEP) y el sistema de justicia en Colombia?",
      context: "La JEP es el tribunal creado por el Acuerdo de Paz de 2016 para juzgar crímenes del conflicto armado. Tiene mandato hasta 2036. Hay debate sobre si debe mantenerse, reformarse o limitarse su alcance, y qué reformas necesita la justicia ordinaria para reducir la impunidad.",
      area: "estado" as const,
      options: [
        {
          order: 1,
          text: "Reformar el sistema de justicia para eliminar la judicialización política y dar más garantías a ciudadanos y empresas frente a excesos judiciales",
          cepedaScore: 0, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende la JEP como instrumento de justicia transicional necesario y apoya reformas que combatan la impunidad.",
          espriellaExplanation: "De la Espriella ha cuestionado la JEP y propone reformas al sistema judicial con énfasis en reducir lo que llama 'judicialización política'.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "Fortalecer la JEP y avanzar en una reforma a la justicia ordinaria que combata la impunidad y mejore el acceso de los ciudadanos a la justicia",
          cepedaScore: 2, espriellaScore: 0, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende la JEP como pilar del Acuerdo de Paz y apoya una reforma a la justicia ordinaria para reducir la impunidad.",
          espriellaExplanation: "De la Espriella ha mostrado posiciones críticas frente a la JEP.",
        },
        {
          order: 4,
          text: "Implementar reformas graduales al sistema de justicia actual para reducir la congestión, sin cambios estructurales",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya reformas más profundas que las meramente operativas.",
          espriellaExplanation: "De la Espriella también acepta reformas graduales, aunque propone cambios estructurales más amplios.",
        },
      ],
    },
    {
      order: 22,
      text: "¿Cuál debe ser la posición del Estado respecto a los derechos de las personas LGBTQ+?",
      context: "La Corte Constitucional reconoció el matrimonio igualitario en 2016 y la adopción homoparental. Estos avances siguen siendo debatidos: para unos son derechos fundamentales a consolidar; para otros, decisiones que deben limitarse, especialmente en lo relacionado con la adopción.",
      area: "estado" as const,
      options: [
        {
          order: 1,
          text: "El Estado debe consolidar los derechos reconocidos por la Corte Constitucional y garantizar su implementación efectiva en todo el país",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha defendido activamente los derechos de la comunidad LGBTQ+ en el Senado y apoya ampliar su protección.",
          espriellaExplanation: "De la Espriella ha expresado posiciones contrarias a la adopción homoparental y al matrimonio igualitario.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "El Estado debe proteger la concepción tradicional de familia y revisar algunos de los avances jurisprudenciales en adopción",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda rechaza limitar los derechos reconocidos por la Corte Constitucional.",
          espriellaExplanation: "De la Espriella y su fórmula vicepresidencial han declarado que los niños merecen una 'familia tradicional' y se oponen a la adopción homoparental.",
        },
        {
          order: 4,
          text: "Mantener el marco jurisprudencial actual sin cambios constitucionales adicionales por el momento",
          cepedaScore: 0, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda prefiere consolidar y ampliar los derechos, no solo mantenerlos.",
          espriellaExplanation: "De la Espriella puede aceptar mantener el status quo como posición más moderada.",
        },
      ],
    },

    // ── AMBIENTE Y CAMPO (4 preguntas) ──────────────────────────────────────
    {
      order: 23,
      text: "¿Qué política de tierras rurales debe implementar el próximo gobierno?",
      context: "El 1% de los propietarios controla cerca del 80% de la tierra rural colombiana, una de las concentraciones más altas del mundo. La distribución de la tierra está en el origen de los conflictos históricos y de las negociaciones de paz. El debate es entre redistribución, seguridad jurídica y modelo de desarrollo agrario.",
      area: "ambiente_campo" as const,
      options: [
        {
          order: 1,
          text: "Acelerar la redistribución y formalización de tierras improductivas o ilegalmente acumuladas, priorizando las comunidades campesinas y el cumplimiento del Acuerdo de Paz",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "La 'Revolución Agraria' de Cepeda propone la redistribución masiva de tierras como condición para la paz y el desarrollo rural.",
          espriellaExplanation: "De la Espriella prioriza la seguridad jurídica de la propiedad y se opone a reformas agrarias redistributivas.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "Garantizar la seguridad jurídica de la propiedad rural y fomentar la productividad mediante inversión privada en el campo",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda no rechaza la seguridad jurídica, pero prioriza la redistribución para corregir la concentración histórica.",
          espriellaExplanation: "De la Espriella propone expandir la frontera agrícola productiva en 1,5 millones de hectáreas y garantizar la propiedad como base del desarrollo rural.",
        },
        {
          order: 4,
          text: "Recuperar tierras de origen ilegal y darlas a campesinos, sin tocar la propiedad privada que tenga origen legítimo",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya esto como mínimo, aunque propone una reforma más amplia.",
          espriellaExplanation: "De la Espriella puede aceptar la recuperación de tierras de origen ilícito sin tocar la propiedad legítima.",
        },
      ],
    },
    {
      order: 24,
      text: "¿Debe Colombia abrir nuevas concesiones para explorar y explotar petróleo y gas?",
      context: "El petróleo financia alrededor del 10% del presupuesto nacional. Abrir nuevas concesiones garantiza ingresos fiscales a mediano plazo; detenerlas aceleraría la transición energética y la diversificación económica, aunque con menores ingresos en el corto plazo.",
      area: "ambiente_campo" as const,
      options: [
        {
          order: 1,
          text: "Colombia debe ampliar las concesiones de exploración para asegurar la estabilidad fiscal y financiar los servicios sociales",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone frenar nuevas concesiones como parte de la transición energética.",
          espriellaExplanation: "De la Espriella se opone firmemente a detener la exploración y defiende ampliar las concesiones para asegurar los ingresos del Estado.",
        },
        {
          order: 2,
          text: "Colombia debe detener nuevas concesiones de exploración para avanzar en la transición energética y diversificar la economía",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda incluye la transición energética como eje de su programa y propone frenar nuevas concesiones de exploración.",
          espriellaExplanation: "De la Espriella se opone totalmente a esta medida por su impacto en las finanzas del Estado.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Mantener las concesiones actuales y permitir nuevas solo fuera de ecosistemas sensibles y territorios de comunidades étnicas",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya como mínimo la protección de ecosistemas sensibles, aunque prefiere frenar toda nueva exploración.",
          espriellaExplanation: "De la Espriella puede aceptar restricciones en zonas de especial sensibilidad ambiental.",
        },
      ],
    },
    {
      order: 25,
      text: "¿Cómo debe el Estado relacionarse con las comunidades indígenas y afrodescendientes en sus territorios?",
      context: "Las comunidades étnicas tienen derechos territoriales reconocidos en la Constitución de 1991, pero frecuentemente enfrentan presiones de proyectos extractivos, colonización ilegal y conflicto armado. La consulta previa es el mecanismo legal de protección central de este debate.",
      area: "ambiente_campo" as const,
      options: [
        {
          order: 1,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 2,
          text: "La consulta previa no debe usarse como veto que bloquee proyectos de desarrollo estratégico para el país",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende la consulta previa como derecho fundamental, incluso cuando limita proyectos económicos.",
          espriellaExplanation: "De la Espriella ha criticado el uso de la consulta previa como obstáculo para proyectos de inversión estratégicos.",
        },
        {
          order: 3,
          text: "El Estado debe garantizar plenamente los derechos territoriales y el mecanismo de consulta previa de las comunidades étnicas",
          cepedaScore: 2, espriellaScore: 0, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda ha sido un defensor sistemático de los derechos de las comunidades indígenas y afrodescendientes y de la consulta previa.",
          espriellaExplanation: "De la Espriella acepta los derechos territoriales con declaraciones de apoyo genérico, sin liderazgo en esta agenda.",
        },
        {
          order: 4,
          text: "Respetar los derechos territoriales siempre que sean compatibles con proyectos de inversión estratégica para el desarrollo regional",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende los derechos territoriales incluso cuando entran en conflicto con proyectos extractivos.",
          espriellaExplanation: "De la Espriella acepta los derechos territoriales solo si no bloquean inversiones que considera estratégicas.",
        },
      ],
    },
    {
      order: 26,
      text: "¿Cómo debe Colombia equilibrar la protección ambiental con el desarrollo económico?",
      context: "Colombia es el segundo país más biodiverso del mundo y enfrenta una crisis acelerada de deforestación en la Amazonía. El desarrollo de proyectos agroindustriales, mineros y de infraestructura frecuentemente colisiona con la protección de ecosistemas estratégicos para el agua y el clima.",
      area: "ambiente_campo" as const,
      options: [
        {
          order: 1,
          text: "El desarrollo económico y la generación de empleo deben tener prioridad; los problemas ambientales se resuelven con mejor tecnología y gestión",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende la prioridad de la protección ambiental sobre los proyectos extractivos cuando entran en conflicto.",
          espriellaExplanation: "De la Espriella propone la 'inteligencia ambiental' para detectar deforestación, pero prioriza el desarrollo económico sobre restricciones ambientales estrictas.",
        },
        {
          order: 2,
          text: "Los ecosistemas estratégicos deben tener prioridad sobre los proyectos extractivos o de infraestructura cuando entren en conflicto",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende la protección de los ecosistemas como prioridad y ha apoyado iniciativas de soberanía alimentaria y transición ecológica.",
          espriellaExplanation: "De la Espriella prioriza la inversión y el desarrollo económico sobre las restricciones ambientales.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Proteger los ecosistemas de mayor biodiversidad y permitir el desarrollo económico responsable en zonas de menor sensibilidad ambiental",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya la protección diferenciada con énfasis en el principio de precaución.",
          espriellaExplanation: "De la Espriella acepta la protección diferenciada sin restricciones generales al desarrollo.",
        },
      ],
    },

    // ── CIERRE / PRIORIDADES (4 preguntas) ──────────────────────────────────
    {
      order: 27,
      text: "¿Cuál debe ser la posición de Colombia en el escenario internacional?",
      context: "Colombia ha tenido históricamente una relación cercana con Estados Unidos, especialmente en seguridad y narcotráfico. El debate es si debe profundizar esa alianza, adoptar una posición soberana e independiente, o priorizar la integración regional latinoamericana.",
      area: "cierre" as const,
      options: [
        {
          order: 1,
          text: "Una alianza estratégica con Estados Unidos como pilar de la política exterior colombiana, con cooperación en seguridad al estilo del Plan Colombia",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende una política exterior soberana y no alineada automáticamente con ninguna potencia.",
          espriellaExplanation: "El plan de De la Espriella propone un 'Plan Colombia II' con alianza cercana con Estados Unidos como eje de la política de seguridad exterior.",
        },
        {
          order: 2,
          text: "Mantener buenas relaciones con todos los países priorizando la integración latinoamericana y la cooperación multilateral",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya el multilateralismo y la integración regional como marcos de la política exterior.",
          espriellaExplanation: "De la Espriella puede aceptar el multilateralismo sin renunciar a la alianza prioritaria con Estados Unidos.",
        },
        {
          order: 3,
          text: "Una política exterior soberana, no subordinada a ninguna potencia, con énfasis en los intereses nacionales y latinoamericanos",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende la autodeterminación y la no subordinación en política exterior como principio rector.",
          espriellaExplanation: "De la Espriella rechaza la política de no-alineamiento y defiende la alianza estratégica con Occidente.",
        },
        {
          order: 4,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
      ],
    },
    {
      order: 28,
      text: "¿Cuál debe ser la posición del Estado respecto a los modelos de familia en Colombia?",
      context: "Colombia reconoce constitucionalmente diversas formas de familia. El debate es si el Estado debe tener una posición neutral frente a los distintos modelos familiares o si debe promover y proteger un modelo en particular, especialmente en lo referente a la adopción y los derechos de los niños.",
      area: "cierre" as const,
      options: [
        {
          order: 1,
          text: "El Estado debe reconocer y proteger todas las formas de familia sin privilegiar ningún modelo en particular",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende el reconocimiento igualitario de todos los tipos de familia por parte del Estado.",
          espriellaExplanation: "De la Espriella defiende la familia como la unión entre un hombre y una mujer y se opone a equiparar otros modelos familiares.",
        },
        {
          order: 2,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 3,
          text: "El Estado debe fortalecer la familia tradicional basada en el matrimonio entre hombre y mujer como núcleo fundamental de la sociedad",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda rechaza que el Estado privilegie un modelo de familia sobre otros.",
          espriellaExplanation: "De la Espriella hace de la defensa de la familia tradicional un pilar central de su programa político.",
        },
        {
          order: 4,
          text: "El Estado debe respetar todos los modelos de familia, priorizando el bienestar y los derechos de los niños en cada caso",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya este enfoque de derechos de los niños dentro de un reconocimiento plural de las familias.",
          espriellaExplanation: "De la Espriella puede aceptar el enfoque centrado en los derechos de los niños, aunque lo interpreta desde la familia tradicional.",
        },
      ],
    },
    {
      order: 29,
      text: "¿Qué enfoque debe priorizar Colombia para reducir la inseguridad en las ciudades?",
      context: "La violencia urbana —homicidios, extorsiones, microtráfico— es una de las principales preocupaciones de los colombianos. Las propuestas van desde el aumento del pie de fuerza y megacárceles hasta la inversión en prevención, empleo juvenil y educación como factores que reducen el reclutamiento criminal.",
      area: "cierre" as const,
      options: [
        {
          order: 1,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 2,
          text: "Aumentar el pie de fuerza policial, construir cárceles de máxima seguridad y endurecer las penas para delitos violentos y crimen organizado",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone como eje el desarrollo social y la seguridad humana, no el aumento del gasto en fuerza pública.",
          espriellaExplanation: "El plan de De la Espriella propone construir 7 megacárceles, aumentar el pie de fuerza y endurecer las penas como eje de la seguridad urbana.",
        },
        {
          order: 3,
          text: "Combinar fortalecimiento de la fuerza pública con programas de prevención, empleo juvenil y acceso a educación en zonas de alto riesgo",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda apoya la combinación, aunque su énfasis está más en la inversión social que en el fortalecimiento militar.",
          espriellaExplanation: "De la Espriella acepta los programas sociales como complemento, aunque su énfasis está en la fuerza coercitiva del Estado.",
        },
        {
          order: 4,
          text: "Priorizar la inversión en programas sociales, empleo juvenil y educación como base de la seguridad ciudadana a largo plazo",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende el concepto de 'seguridad humana' con inversión social como eje principal frente a la violencia urbana.",
          espriellaExplanation: "De la Espriella no prioriza el enfoque social sobre las medidas coercitivas de seguridad.",
        },
      ],
    },
    {
      order: 30,
      text: "¿Cuál es el modelo de país que Colombia necesita para los próximos cuatro años?",
      context: "La segunda vuelta de 2026 enfrenta dos visiones del país: una con mayor presencia estatal, redistribución y prioridad en derechos sociales y transición ambiental; y otra orientada a la libertad económica, la reducción del Estado y el crecimiento liderado por el sector privado.",
      area: "cierre" as const,
      options: [
        {
          order: 1,
          text: "Más libertad económica, menor intervención del Estado y crecimiento liderado por la inversión privada como motor del desarrollo",
          cepedaScore: -1, espriellaScore: 2, direction: "right" as const, isNeutral: false,
          cepedaExplanation: "Cepeda propone un Estado activo como garante de derechos y redistribuidor de la riqueza.",
          espriellaExplanation: "De la Espriella defiende una 'economía libertaria' con reducción del Estado, mayor apertura y crecimiento impulsado por la iniciativa privada.",
        },
        {
          order: 2,
          text: "Mayor redistribución, un Estado garante de derechos sociales y una transición hacia un modelo económico más sostenible y equitativo",
          cepedaScore: 2, espriellaScore: -1, direction: "left" as const, isNeutral: false,
          cepedaExplanation: "Cepeda defiende un modelo con Estado fuerte, equidad estructural y transición ecológica como ejes del desarrollo.",
          espriellaExplanation: "De la Espriella rechaza el mayor protagonismo del Estado como ineficiente y contrario al crecimiento.",
        },
        {
          order: 3,
          text: "No tengo una posición clara",
          cepedaScore: 0, espriellaScore: 0, direction: "down" as const, isNeutral: true,
          cepedaExplanation: "Sin posición definida.", espriellaExplanation: "Sin posición definida.",
        },
        {
          order: 4,
          text: "Un modelo mixto y pragmático que combine iniciativa privada, servicios públicos de calidad y mecanismos de protección social eficientes",
          cepedaScore: 1, espriellaScore: 1, direction: "down" as const, isNeutral: false,
          cepedaExplanation: "Cepeda acepta el pragmatismo como punto de convergencia, aunque su programa apunta a transformaciones más profundas.",
          espriellaExplanation: "De la Espriella puede presentarse como pragmático, aunque su propuesta se orienta claramente hacia el lado del mercado.",
        },
      ],
    },
  ];

  for (const q of questions) {
    await prisma.question.create({
      data: {
        order: q.order,
        text: q.text,
        context: q.context ?? "",
        area: q.area,
        options: {
          create: q.options.map((o) => ({
            order: o.order,
            text: o.text,
            cepedaScore: o.cepedaScore,
            espriellaScore: o.espriellaScore,
            direction: o.direction,
            isNeutral: o.isNeutral,
            cepedaExplanation: o.cepedaExplanation,
            espriellaExplanation: o.espriellaExplanation,
          })),
        },
      },
    });
  }

  await prisma.source.createMany({
    data: [
      {
        title: "Programa de gobierno Iván Cepeda 2026-2030 — 'El poder de la verdad'",
        url: "https://www.cepedapresidente.co/programa-de-gobierno",
        description: "Programa oficial de gobierno de Iván Cepeda Castro, organizado en cuatro revoluciones: ética, agraria, social/económica y política/democrática.",
        area: null,
      },
      {
        title: "Programa de gobierno Abelardo de la Espriella 2026-2030 — 'Patria Milagro'",
        url: "https://defensoresdelapatria.com/wp-content/uploads/2026/04/PROPUESTAS-DEL-TIGRE.pdf",
        description: "Trece propuestas de gobierno de Abelardo de la Espriella, organizadas en torno a seguridad, reducción del Estado, libertad económica y valores familiares.",
        area: null,
      },
      {
        title: "Comparación de propuestas económicas Cepeda vs. De la Espriella — El Colombiano",
        url: "https://www.elcolombiano.com/negocios/propuestas-economicas-cepeda-abelardo-segunda-vuelta-presidencia-DH37213734",
        description: "Análisis comparativo de las propuestas económicas de los dos candidatos a la segunda vuelta presidencial de Colombia 2026.",
        area: "economia",
      },
      {
        title: "Posiciones sobre seguridad y paz — El Espectador",
        url: "https://www.elespectador.com/politica/elecciones-colombia-2026/habra-o-no-debate-presidencial-estas-son-las-propuestas-y-lo-que-dicen-de-la-espriella-y-cepeda-noticias-hoy/",
        description: "Análisis de las propuestas de Cepeda y De la Espriella en materia de seguridad, diálogos con grupos armados y Acuerdo de Paz.",
        area: "seguridad",
      },
      {
        title: "Constitución Política de Colombia 1991",
        url: null,
        description: "Texto constitucional colombiano vigente, base de todos los derechos y deberes ciudadanos mencionados en las preguntas.",
        area: "estado",
      },
    ],
  });

  console.log("Seed completado: 30 preguntas imparciales con opciones en orden mixto insertadas.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
