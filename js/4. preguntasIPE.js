const preguntasIPE = [
  //Tema 1: Proceso de selección
  {
    enunciado: "En las primeras fases de un proceso de selección, el objetivo de la persona candidata es...",
    opciones: ["Ser elegida frente al resto", "Negociar las condiciones del contrato", "No ser descartada", "Conocer a su responsable directo"],
    correcta: 2,
    explicacion: "La correcta es No ser descartada porque en las primeras fases de un proceso de selección se realiza una criba para eliminar las candidaturas que no cumplen los requisitos del puesto. El objetivo inicial es superar estos filtros y avanzar a las siguientes etapas, donde se evaluarán con más detalle las competencias y aptitudes de cada candidato."
},
{
    enunciado: "Según la tabla de fases, la criba curricular la decide habitualmente...",
    opciones: ["Un sistema informático y/o una persona técnica de selección", "El área técnica que contrata", "Personas observadoras con una rúbrica", "Recursos humanos junto con el responsable directo"],
    correcta: 0,
    explicacion: "La correcta es Un sistema informático y/o una persona técnica de selección porque la criba curricular es una primera fase en la que se revisan los currículums para comprobar si cumplen los requisitos básicos del puesto. Puede realizarse mediante sistemas informáticos de gestión de candidaturas (ATS), que filtran o clasifican solicitudes, o mediante personal especializado en selección."
},
{
    enunciado: "Para un sistema de gestión de candidaturas, un currículum entregado como imagen es...",
    opciones: ["El formato más legible", "Un archivo que se convierte sin pérdidas", "Un currículum que puntúa más por su diseño", "Una hoja en blanco"],
    correcta: 3,
    explicacion: "La correcta es Una hoja en blanco porque algunos sistemas de gestión de candidaturas (ATS) no pueden extraer correctamente el texto de un currículum presentado como imagen. Si el programa no dispone de reconocimiento óptico de caracteres (OCR), puede interpretar el documento como si no contuviera información. Por ello, es recomendable utilizar formatos con texto seleccionable y una estructura sencilla."
},
{
    enunciado: "Frente a una decisión de selección basada únicamente en un tratamiento automatizado, el artículo 22 del RGPD te reconoce el derecho a...",
    opciones: ["Conocer el nombre y la puntuación de las demás personas candidatas", "Obtener intervención humana, expresar tu punto de vista e impugnar la decisión", "Exigir siempre una entrevista presencial antes de cualquier descarte", "Que la criba se repita con otro programa distinto"],
    correcta: 1,
    explicacion: "La correcta es Obtener intervención humana, expresar tu punto de vista e impugnar la decisión porque el artículo 22 del Reglamento General de Protección de Datos (RGPD) protege frente a decisiones basadas únicamente en tratamientos automatizados que produzcan efectos jurídicos o afecten significativamente a las personas. Cuando estas decisiones están permitidas en determinados supuestos, deben existir garantías adecuadas, entre ellas la posibilidad de solicitar intervención humana, expresar la propia opinión e impugnar la decisión."
},
{
    enunciado: "La aptitud numérica, el razonamiento abstracto y la atención y percepción se evalúan con...",
    opciones: ["Dinámicas de grupo", "Test de personalidad", "Pruebas psicotécnicas de aptitud", "Pruebas de actitud"],
    correcta: 2,
    explicacion: "La correcta es Pruebas psicotécnicas de aptitud porque estos test permiten evaluar capacidades cognitivas y habilidades específicas, como el razonamiento numérico, lógico y abstracto, así como la atención y la percepción. No deben confundirse con las pruebas de actitud, que evalúan la disposición o comportamiento de una persona, ni con los test de personalidad."
},
{
    enunciado: "En un test de personalidad, un perfil demasiado perfecto...",
    opciones: ["Obtiene la mejor puntuación", "Obliga a repetir las pruebas de aptitud", "Se marca como no válido por las escalas de control", "No influye, porque no hay respuestas correctas"],
    correcta: 2,
    explicacion: "La correcta es Se marca como no válido por las escalas de control porque los test de personalidad pueden incluir escalas que detectan respuestas poco sinceras, inconsistentes o excesivamente favorables. Cuando una persona intenta presentar una imagen demasiado perfecta, estas escalas pueden identificar un posible sesgo de deseabilidad social y considerar que el perfil no es fiable."
},
{
    enunciado: "En una dinámica de grupo se evalúa sobre todo...",
    opciones: ["Quién habla más, con más seguridad y mejor argumentación", "La conducta: cómo escuchas, si aportas datos, si integras lo que dicen otros y si gestionas el tiempo", "Que el grupo llegue a la solución correcta en el tiempo fijado", "Los conocimientos técnicos del puesto aplicados al caso"],
    correcta: 1,
    explicacion: "La correcta es La conducta: cómo escuchas, si aportas datos, si integras lo que dicen otros y si gestionas el tiempo porque las dinámicas de grupo permiten observar las habilidades sociales y profesionales de los candidatos. Se valoran aspectos como la comunicación, la escucha activa, el trabajo en equipo, la capacidad de colaboración y la gestión del tiempo. No se trata simplemente de hablar más que los demás o imponer una solución."
},
{
    enunciado: "Una entrevista de panel es aquella en la que...",
    opciones: ["Varias personas candidatas responden juntas", "Grabas tus respuestas sin nadie al otro lado", "Varias personas entrevistan a la vez", "Se hacen muchas preguntas seguidas, sin pausa"],
    correcta: 2,
    explicacion: "La correcta es Varias personas entrevistan a la vez porque una entrevista de panel consiste en que varios entrevistadores evalúan simultáneamente a una misma persona candidata. Pueden participar profesionales de recursos humanos, responsables del departamento y especialistas técnicos. Esto permite obtener diferentes perspectivas y realizar una valoración más completa del candidato."
},
{
    enunciado: "Según el libro, la entrevista más justa y comparable es la...",
    opciones: ["Semiestructurada", "Libre", "Biográfica", "Estructurada"],
    correcta: 3,
    explicacion: "La correcta es Estructurada porque en este tipo de entrevista se realizan las mismas preguntas a todas las personas candidatas y se utilizan criterios de evaluación previamente establecidos. Esto facilita comparar las respuestas de manera objetiva, reduce la influencia de los sesgos personales y aumenta la igualdad de oportunidades durante el proceso de selección."
},
{
    enunciado: "¿Cuál de estas preguntas NO es improcedente en una entrevista?",
    opciones: ["¿Qué distribuciones de Linux has administrado?", "¿Piensas tener hijos pronto?", "¿Cuál es tu estado civil?", "¿A qué partido votas?"],
    correcta: 0,
    explicacion: "La correcta es ¿Qué distribuciones de Linux has administrado? porque es una pregunta relacionada directamente con los conocimientos técnicos y la experiencia profesional necesarios para un puesto de administración de sistemas. En cambio, preguntar por los planes familiares, el estado civil o las preferencias políticas supone solicitar información personal que no resulta pertinente para evaluar la capacidad profesional y puede dar lugar a discriminación."
},
{
    enunciado: "Tras el reconocimiento médico, a la empresa le llegan...",
    opciones: ["Los resultados de las analíticas", "Solo las conclusiones de aptitud para el puesto", "El historial clínico completo", "Los diagnósticos que tengas"],
    correcta: 1,
    explicacion: "La correcta es Solo las conclusiones de aptitud para el puesto porque los resultados médicos individuales son información confidencial protegida por la normativa de protección de datos y prevención de riesgos laborales. La empresa únicamente debe recibir las conclusiones necesarias sobre la aptitud de la persona trabajadora para desempeñar su puesto o las medidas preventivas necesarias, sin acceder a diagnósticos, analíticas ni historiales clínicos completos."
},
{
    enunciado: "Sobre la retribución, el libro recomienda...",
    opciones: ["Aceptar lo que te ofrezcan para no perder el puesto", "Dar una cifra exacta al principio de la entrevista", "No preguntar por el convenio ni por el tipo de contrato", "No abrir la cifra si puedes evitarlo y manejar una banda apoyada en el convenio del sector"],
    correcta: 3,
    explicacion: "La correcta es No abrir la cifra si puedes evitarlo y manejar una banda apoyada en el convenio del sector porque durante una entrevista de trabajo es recomendable evitar dar una cantidad salarial exacta demasiado pronto. Es preferible conocer las condiciones del puesto, consultar el convenio colectivo aplicable y establecer una horquilla salarial razonable. Esto permite negociar con mayor información y evita limitar las posibilidades de obtener una retribución adecuada."
},
{
    enunciado: "En tu presencia digital durante un proceso de selección, lo que más se consulta es...",
    opciones: ["Lo contradictorio: fechas o titulaciones que no cuadran entre tu perfil y tu currículum", "El número de seguidores y la frecuencia de publicación", "Las fotografías personales y de vacaciones", "Lo más llamativo o polémico que hayas publicado"],
    correcta: 0,
    explicacion: "La correcta es Lo contradictorio: fechas o titulaciones que no cuadran entre tu perfil y tu currículum porque los responsables de selección pueden revisar la presencia profesional digital de una persona candidata para comprobar la coherencia de la información aportada. Las diferencias entre fechas de experiencia laboral, titulaciones o puestos desempeñados pueden generar dudas sobre la veracidad del currículum. Por ello, es importante mantener actualizados y coherentes los perfiles profesionales."
},
{
    enunciado: "En el método STAR, el error típico de la A (acción) es...",
    opciones: ["Describir el objetivo del equipo y no tu responsabilidad", "Terminar sin decir en qué acabó", "Hablar en plural: «hicimos», «se decidió»", "Extenderse tanto en el contexto que no queda tiempo"],
    correcta: 2,
    explicacion: "La correcta es Hablar en plural: «hicimos», «se decidió» porque el método STAR (Situación, Tarea, Acción y Resultado) se utiliza para explicar experiencias profesionales en entrevistas. En la fase de Acción debemos describir qué hicimos personalmente para resolver la situación. Si utilizamos expresiones generales como «hicimos» o «se decidió», el entrevistador no puede identificar nuestra aportación individual. Es preferible utilizar expresiones como «analicé», «configuré», «propuse» o «resolví»."
},
{
    enunciado: "La entrevista por competencias parte del supuesto de que...",
    opciones: ["Los títulos predicen el rendimiento en el puesto", "La mejor previsión de la conducta futura es la conducta pasada", "Las respuestas memorizadas demuestran preparación", "La personalidad no cambia con la experiencia"],
    correcta: 1,
    explicacion: "La correcta es La mejor previsión de la conducta futura es la conducta pasada porque las entrevistas por competencias analizan cómo ha actuado una persona en situaciones reales anteriores para prever cómo podría comportarse en circunstancias similares en el futuro. Por ello, suelen pedir ejemplos concretos de experiencias profesionales, utilizando métodos como STAR (Situación, Tarea, Acción y Resultado)."
},
{
    enunciado: "Una agencia de colocación...",
    opciones: ["Te contrata para cederte temporalmente a otra empresa usuaria", "Puede cobrarte una cuota razonable por gestionar tu candidatura", "Solo puede ser pública y depende del servicio de empleo estatal", "Intermedia entre ofertas y personas, figura en el registro del servicio público de empleo y no puede cobrarte"],
    correcta: 3,
    explicacion: "La correcta es Intermedia entre ofertas y personas, figura en el registro del servicio público de empleo y no puede cobrarte porque las agencias de colocación actúan como intermediarias entre empresas que buscan trabajadores y personas que buscan empleo. Deben cumplir los requisitos legales correspondientes y sus servicios son gratuitos para las personas trabajadoras. A diferencia de una ETT, una agencia de colocación no contrata al trabajador para cederlo temporalmente a otra empresa."
},
{
    enunciado: "Si trabajas a través de una ETT, la prevención de riesgos del puesto corresponde a...",
    opciones: ["La empresa usuaria", "El servicio público de empleo", "La ETT", "La persona trabajadora"],
    correcta: 0,
    explicacion: "La correcta es La empresa usuaria porque es la empresa donde el trabajador desarrolla efectivamente su actividad y la responsable de las condiciones de seguridad y salud durante la prestación del servicio. Debe garantizar que el puesto reúne las condiciones preventivas adecuadas. La ETT también tiene obligaciones en materia de prevención, como la formación y la vigilancia de la salud que le correspondan."
},
{
    enunciado: "Con una ETT tienes derecho a la retribución total establecida para el puesto en...",
    opciones: ["El salario mínimo interprofesional", "Lo que pacten la ETT y la empresa usuaria", "El convenio aplicable a la empresa usuaria", "El convenio de la ETT"],
    correcta: 2,
    explicacion: "La correcta es El convenio aplicable a la empresa usuaria porque las personas contratadas por una Empresa de Trabajo Temporal (ETT) tienen derecho, durante su puesta a disposición, a las condiciones esenciales de trabajo y empleo que les corresponderían si hubieran sido contratadas directamente por la empresa usuaria para ocupar el mismo puesto. Esto incluye la retribución establecida conforme a la normativa y al convenio colectivo aplicable."
},
{
    enunciado: "Al salir de un ciclo formativo, el formato de currículum más habitual es el...",
    opciones: ["Mixto", "Cronológico inverso", "Europass", "Funcional"],
    correcta: 1,
    explicacion: "La correcta es Cronológico inverso porque este formato de currículum presenta primero la formación y las experiencias profesionales más recientes y después las anteriores. Es uno de los formatos más utilizados en los procesos de selección porque permite identificar rápidamente la situación actual del candidato, sus últimos estudios y su experiencia más reciente."
},
{
    enunciado: "¿Qué dato NO debe figurar en el currículum?",
    opciones: ["Las prácticas, con funciones y resultados", "Los idiomas con su nivel del marco europeo", "La denominación exacta del título", "El número del documento de identidad"],
    correcta: 3,
    explicacion: "La correcta es El número del documento de identidad porque no es necesario incluir el DNI o NIE en un currículum para participar en un proceso de selección. Se trata de un dato personal que conviene proteger y facilitar únicamente cuando resulte necesario. En cambio, la formación, los idiomas y las prácticas profesionales son datos relevantes para evaluar las competencias de una persona candidata."
},
{
    enunciado: "El mercado oculto existe porque...",
    opciones: ["Publicar una oferta genera cientos de candidaturas y una recomendación reduce la incertidumbre", "Las empresas prefieren contratar a familiares y amistades de la plantilla", "La ley prohíbe publicar las ofertas de algunos sectores", "Las ETT se quedan con las mejores vacantes antes de publicarlas"],
    correcta: 0,
    explicacion: "La correcta es Publicar una oferta genera cientos de candidaturas y una recomendación reduce la incertidumbre porque el mercado laboral oculto está formado por oportunidades de empleo que no llegan a publicarse abiertamente. Muchas empresas recurren a contactos profesionales, recomendaciones o candidaturas espontáneas para reducir el tiempo y los recursos dedicados a la selección de personal."
},
{
    enunciado: "Pedir a un profesional veinte minutos para preguntarle cómo es su trabajo, sin pedirle empleo, es...",
    opciones: ["Una candidatura espontánea", "Una presentación de treinta segundos", "Una entrevista informativa", "Una entrevista de cribado"],
    correcta: 2,
    explicacion: "La correcta es Una entrevista informativa porque consiste en conversar con un profesional para conocer mejor su trabajo, el sector, las competencias necesarias y las oportunidades de desarrollo profesional. Su objetivo principal no es solicitar directamente un empleo, sino obtener información, orientación y ampliar la red de contactos profesionales."
},
{
    enunciado: "¿Cuál de estos es un objetivo de actividad?",
    opciones: ["Conseguir tres entrevistas al mes", "Dos contactos nuevos y una candidatura espontánea por semana", "Que me contraten antes de junio", "Superar la primera entrevista en la mitad de los procesos"],
    correcta: 1,
    explicacion: "La correcta es Dos contactos nuevos y una candidatura espontánea por semana porque los objetivos de actividad se centran en acciones concretas que dependen directamente de la persona, como enviar candidaturas o establecer contactos profesionales. En cambio, conseguir entrevistas, superar procesos de selección o lograr una contratación son objetivos de resultado que también dependen de las decisiones de las empresas."
},
{
    enunciado: "EURES es...",
    opciones: ["El registro europeo de títulos", "Un programa de prácticas en empresas europeas", "El modelo de currículum europeo", "El portal europeo de empleo, con ofertas de los países del Espacio Económico Europeo"],
    correcta: 3,
    explicacion: "La correcta es El portal europeo de empleo, con ofertas de los países del Espacio Económico Europeo porque EURES (European Employment Services) es una red europea de cooperación para facilitar la movilidad laboral. Permite consultar ofertas de empleo, obtener información sobre las condiciones de vida y trabajo y acceder a servicios de orientación para buscar empleo en otros países europeos. También incluye Suiza."
},

//hasta la 24 incluída

];