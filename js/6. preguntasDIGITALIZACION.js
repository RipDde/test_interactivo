const preguntasDIGITALIZACION = [
    // Unidad 1
    {
    enunciado: "¿Qué tecnología impulsó la primera revolución industrial?",
    opciones: ["La máquina de vapor y la mecanización", "La nube pública", "La realidad aumentada", "Las redes TCP/IP"],
    correcta: 0,
    explicacion: "La correcta es La máquina de vapor y la mecanización porque la primera revolución industrial se caracterizó por la introducción de máquinas impulsadas por vapor que permitieron mecanizar la producción y sustituir gran parte del trabajo manual."
},
{
    enunciado: "¿Qué distingue fundamentalmente la cuarta revolución de la tercera?",
    opciones: ["La conexión continua entre sistemas y la respuesta basada en datos", "El uso por primera vez de ordenadores", "La eliminación de toda supervisión humana", "El abandono de las redes"],
    correcta: 0,
    explicacion: "La correcta es La conexión continua entre sistemas y la respuesta basada en datos porque la cuarta revolución industrial se caracteriza por la interconexión de sistemas, el intercambio de información en tiempo real y la automatización de decisiones a partir de los datos obtenidos."
},
{
    enunciado: "Un administrador revisa manualmente cada semana el disco de cada servidor. ¿Qué representa principalmente?",
    opciones: ["Una intervención de realidad aumentada", "Una tarea informatizada pero no integrada automáticamente", "Un gemelo digital", "Una red blockchain"],
    correcta: 1,
    explicacion: "La correcta es Una tarea informatizada pero no integrada automáticamente porque, aunque se utilizan herramientas informáticas para revisar los servidores, el proceso sigue dependiendo de una intervención manual y no existe una automatización que supervise y gestione los datos de forma continua."
},
{
    enunciado: "¿Qué conjunto expresa los tres elementos básicos de la digitalización?",
    opciones: ["Hardware, licencia y factura", "Cámara, cable y monitor", "Dato, conectividad y automatización", "Impresora, escáner y ratón"],
    correcta: 2,
    explicacion: "La correcta es Dato, conectividad y automatización porque la digitalización se basa en recopilar información, conectar sistemas para intercambiarla y automatizar procesos utilizando esos datos, mejorando así la eficiencia y la toma de decisiones."
},
{
    enunciado: "¿Por qué un registro de incidencias debe almacenarse en formato reutilizable?",
    opciones: ["Para analizar tendencias y tomar decisiones respaldadas por datos", "Para impedir cualquier consulta", "Para aumentar el número de archivos", "Para sustituir todas las copias"],
    correcta: 0,
    explicacion: "La correcta es Para analizar tendencias y tomar decisiones respaldadas por datos porque almacenar las incidencias en un formato reutilizable permite consultar y comparar registros, detectar problemas recurrentes, identificar tendencias y aplicar mejoras basadas en información objetiva."
},
{
    enunciado: "¿Qué función cumple una API entre Zabbix y GLPI?",
    opciones: ["Permitir intercambio estructurado de información entre aplicaciones", "Refrigerar los servidores", "Producir electricidad de emergencia", "Imprimir etiquetas de rack"],
    correcta: 0,
    explicacion: "La correcta es Permitir intercambio estructurado de información entre aplicaciones porque una API permite que diferentes sistemas, como Zabbix y GLPI, se comuniquen e intercambien datos de forma organizada y automatizada, facilitando la integración de sus funcionalidades."
},
{
    enunciado: "Pasar un inventario en papel a Excel sin cambiar el procedimiento es...",
    opciones: ["Gemelo digital", "Digitalización de soporte", "Transformación del modelo de negocio", "Convergencia OT obligatoria"],
    correcta: 1,
    explicacion: "La correcta es Digitalización de soporte porque únicamente se sustituye el formato físico por uno digital, como una hoja de Excel, sin modificar el procedimiento de trabajo ni introducir automatizaciones o mejoras en el proceso."
},
{
    enunciado: "Que un alta de empleado cree cuenta y asigne permisos automáticamente es...",
    opciones: ["Realidad virtual", "Digitalización de soporte exclusivamente", "Digitalización de procesos", "Primera revolución industrial"],
    correcta: 2,
    explicacion: "La correcta es Digitalización de procesos porque se automatizan tareas que anteriormente requerían intervención manual, como crear cuentas y asignar permisos, integrando diferentes operaciones en un mismo procedimiento y mejorando la eficiencia."
},
{
    enunciado: "Un integrador vende infraestructura gestionada por suscripción en lugar de instalaciones puntuales. ¿Qué nivel ejemplifica?",
    opciones: ["Transformación digital del modelo de negocio", "Simple escaneo documental", "Una prueba de restauración", "Un servicio DNS"],
    correcta: 0,
    explicacion: "La correcta es Transformación digital del modelo de negocio porque la empresa modifica su forma de ofrecer servicios y obtener ingresos, pasando de instalaciones puntuales a un modelo de suscripción con gestión continua de la infraestructura."
},
{
    enunciado: "¿Qué define mejor un sistema ciberfísico?",
    opciones: ["Interacción entre dispositivos físicos, software y acciones con retroalimentación", "Una hoja de cálculo aislada", "Un archivo PDF estático", "Un ordenador sin sensores"],
    correcta: 0,
    explicacion: "La correcta es Interacción entre dispositivos físicos, software y acciones con retroalimentación porque un sistema ciberfísico integra elementos físicos, sensores y programas informáticos para recopilar datos, procesarlos y ejecutar acciones sobre el entorno, utilizando la retroalimentación para ajustar su funcionamiento."
},
{
    enunciado: "¿Cuál es el orden lógico de una administración data-driven?",
    opciones: ["Publicar, vender, facturar y olvidar", "Capturar, integrar, analizar y actuar", "Actuar, borrar, imprimir y archivar", "Comprar, instalar, apagar y retirar"],
    correcta: 1,
    explicacion: "La correcta es Capturar, integrar, analizar y actuar porque una administración basada en datos comienza recopilando información, después la integra y analiza para obtener conclusiones y, finalmente, toma decisiones y ejecuta acciones fundamentadas en los resultados."
},
{
    enunciado: "¿Cuál es un ejemplo físico de OT en un CPD?",
    opciones: ["La aplicación de nóminas", "El correo corporativo", "El sistema de climatización controlada", "El procesador de textos"],
    correcta: 2,
    explicacion: "La correcta es El sistema de climatización controlada porque la tecnología operativa (OT) se encarga de supervisar y controlar procesos físicos, como la temperatura y la refrigeración de un centro de procesamiento de datos (CPD), garantizando las condiciones adecuadas para el funcionamiento de los equipos."
},
{
    enunciado: "¿Qué gestiona principalmente el entorno IT?",
    opciones: ["La información y las aplicaciones de negocio", "Solo los motores de fabricación", "Únicamente los sensores de humo", "Exclusivamente la iluminación"],
    correcta: 0,
    explicacion: "La correcta es La información y las aplicaciones de negocio porque las tecnologías de la información (IT) se ocupan de gestionar datos, sistemas informáticos, redes, servidores, bases de datos y aplicaciones que permiten desarrollar las actividades digitales de una organización."
},
{
    enunciado: "¿Cuál es la prioridad más característica de OT?",
    opciones: ["Continuidad y disponibilidad de los procesos físicos", "Cambiar equipos cada semana", "Eliminar los controles de acceso", "Permitir reinicios sin planificación"],
    correcta: 0,
    explicacion: "La correcta es Continuidad y disponibilidad de los procesos físicos porque la tecnología operativa (OT) controla sistemas físicos cuyo funcionamiento debe mantenerse estable y continuo, ya que una interrupción inesperada puede detener la producción, afectar a servicios críticos o provocar problemas de seguridad."
},
{
    enunciado: "¿Qué significa convergencia IT/OT?",
    opciones: ["Sustituir la red por papel", "Compartir de manera controlada datos entre operaciones físicas y sistemas de información", "Desconectar todos los sensores", "Eliminar las bases de datos"],
    correcta: 1,
    explicacion: "La correcta es Compartir de manera controlada datos entre operaciones físicas y sistemas de información porque la convergencia IT/OT integra las tecnologías de la información con las tecnologías operativas, permitiendo intercambiar datos entre sistemas informáticos y procesos físicos para mejorar la supervisión, la coordinación y la toma de decisiones."
},
{
    enunciado: "¿Qué riesgo aumenta al conectar sensores y autómatas a la red?",
    opciones: ["La imposibilidad de monitorizar", "La reducción automática de amenazas a cero", "La superficie de ataque si no hay segmentación y control de accesos", "La desaparición de los datos"],
    correcta: 2,
    explicacion: "La correcta es La superficie de ataque si no hay segmentación y control de accesos porque conectar sensores y autómatas a una red aumenta los posibles puntos de entrada para los atacantes. Por ello, es fundamental aplicar medidas de seguridad como la segmentación de redes, el uso de credenciales seguras y las políticas de control de acceso para proteger los sistemas operativos industriales."
},
{
    enunciado: "¿Cuál es un uso propio de PowerShell en Windows Server?",
    opciones: ["Mostrar realidad aumentada", "Automatizar altas y administración de cuentas y equipos", "Fabricar carcasas físicas", "Aumentar la autonomía eléctrica del SAI"],
    correcta: 1,
    explicacion: "La correcta es Automatizar altas y administración de cuentas y equipos porque PowerShell es una herramienta de administración y automatización de Windows que permite ejecutar comandos (cmdlets) y scripts para gestionar usuarios, grupos, permisos, equipos y servicios. En Windows Server resulta especialmente útil para automatizar tareas repetitivas y administrar sistemas de forma eficiente."
},
{
    enunciado: "¿Qué demuestra que una copia de seguridad es recuperable?",
    opciones: ["Una prueba de restauración satisfactoria", "Que exista una carpeta llamada backup", "Que se haya comprado almacenamiento", "Que nunca haya errores en los registros"],
    correcta: 0,
    explicacion: "La correcta es Una prueba de restauración satisfactoria porque la existencia de una copia de seguridad no garantiza que los datos puedan recuperarse correctamente. Es necesario realizar pruebas de restauración periódicas para comprobar la integridad de los archivos y verificar que los sistemas y servicios pueden recuperarse ante una pérdida de información."
},
{
    enunciado: "¿Qué herramienta se utiliza para gestionar copias de seguridad?",
    opciones: ["Veeam", "Unity", "FreeCAD", "Mosquitto"],
    correcta: 0,
    explicacion: "La correcta es Veeam porque es una herramienta especializada en la gestión de copias de seguridad y recuperación de datos. Permite programar y automatizar backups, proteger servidores y máquinas virtuales, y restaurar información en caso de fallos, pérdidas de datos o incidentes de seguridad."
},
{
    enunciado: "¿Qué proporciona Active Directory?",
    opciones: ["Un registro blockchain", "Gestión centralizada de identidades y permisos en entornos compatibles", "La impresión de un soporte de rack", "El análisis térmico de una sala"],
    correcta: 1,
    explicacion: "La correcta es Gestión centralizada de identidades y permisos en entornos compatibles porque Active Directory es un servicio de directorio que permite administrar de forma centralizada usuarios, grupos, equipos y permisos dentro de una red. Además, facilita la autenticación, el control de acceso a los recursos y la aplicación de políticas de seguridad."
},
{
    enunciado: "¿Para qué se utiliza una base de conocimiento en soporte?",
    opciones: ["Para sustituir la autenticación", "Para imprimir equipos", "Para documentar soluciones reutilizables y facilitar autoservicio", "Para evitar registrar incidencias"],
    correcta: 2,
    explicacion: "La correcta es Para documentar soluciones reutilizables y facilitar autoservicio porque una base de conocimiento permite almacenar procedimientos, guías y soluciones a problemas habituales. Esto facilita que los técnicos resuelvan incidencias recurrentes de forma más rápida y que los usuarios puedan solucionar determinadas dificultades por sí mismos."
},
{
    enunciado: "¿Qué caracteriza una arquitectura componible?",
    opciones: ["Servicios especializados conectados mediante interfaces", "Un único programa que necesariamente lo hace todo", "La desconexión de todos los módulos", "La prohibición de las API"],
    correcta: 0,
    explicacion: "La correcta es Servicios especializados conectados mediante interfaces porque una arquitectura componible divide un sistema en componentes o servicios independientes, cada uno especializado en una función. Estos componentes se comunican mediante interfaces, como las API, lo que facilita su integración, mantenimiento, actualización y reutilización sin modificar todo el sistema."
},
{
    enunciado: "¿Qué mide un analista de observabilidad?",
    opciones: ["Métricas, registros y trazas para comprender el estado del servicio", "Solo el precio de impresoras", "Únicamente el diseño gráfico", "El peso de las bandejas de rack"],
    correcta: 0,
    explicacion: "La correcta es Métricas, registros y trazas para comprender el estado del servicio porque la observabilidad permite conocer el funcionamiento interno de sistemas y aplicaciones mediante el análisis de métricas de rendimiento, registros de eventos y trazas de ejecución. Esta información ayuda a detectar anomalías, diagnosticar errores y anticipar posibles problemas antes de que afecten a los usuarios."
},
{
    enunciado: "¿Qué secuencia representa el servicio de extremo a extremo?",
    opciones: ["Instalación, apagado y retirada inmediata", "Registro, borrado y ausencia de validación", "Alerta, diagnóstico, resolución, comprobación y documentación", "Compra, impresión, envío y olvido"],
    correcta: 2,
    explicacion: "La correcta es Alerta, diagnóstico, resolución, comprobación y documentación porque la gestión completa de un servicio comienza con la detección de una incidencia, continúa con el análisis y la solución del problema, y finaliza verificando que todo funciona correctamente y documentando las acciones realizadas para garantizar la trazabilidad."
},
{
    enunciado: "¿Qué indica que hay un punto de corte en el flujo digital?",
    opciones: ["Que alguien debe copiar manualmente datos entre herramientas", "Que se use una API correctamente", "Que se identifique el mismo activo en todas las aplicaciones", "Que exista un historial de cambios"],
    correcta: 0,
    explicacion: "La correcta es Que alguien debe copiar manualmente datos entre herramientas porque un punto de corte en el flujo digital aparece cuando la información no se transmite automáticamente entre sistemas y requiere intervención humana. Esto puede provocar errores de transcripción, duplicidades, retrasos y pérdida de información."
},
{
    enunciado: "¿Qué beneficio ofrece la monitorización proactiva?",
    opciones: ["Detectar problemas antes de que los usuarios los comuniquen", "Garantizar la ausencia de averías", "Eliminar cualquier coste de operación", "Evitar documentar incidencias"],
    correcta: 0,
    explicacion: "La correcta es Detectar problemas antes de que los usuarios los comuniquen porque la monitorización proactiva permite supervisar continuamente servidores, redes y servicios mediante métricas y alertas automáticas. De esta forma, los administradores pueden identificar anomalías y actuar antes de que los problemas afecten significativamente a los usuarios."
},
{
    enunciado: "¿Qué riesgo tiene automatizar una configuración incorrecta?",
    opciones: ["Garantizar siempre un ahorro neto", "Propagar el fallo a numerosos equipos", "Impedir que se ejecute en más de uno", "Evitar cualquier incidente de seguridad"],
    correcta: 1,
    explicacion: "La correcta es Propagar el fallo a numerosos equipos porque las herramientas de automatización permiten aplicar configuraciones de forma simultánea a múltiples sistemas. Si la configuración contiene errores, estos pueden extenderse rápidamente a todos los equipos afectados, provocando fallos generalizados. Por ello, es importante realizar pruebas y establecer controles antes de ejecutar despliegues masivos."
},
{
    enunciado: "¿Qué medida reduce riesgos antes de desplegar a 200 equipos?",
    opciones: ["Desactivar el registro de cambios", "Omitir la revisión de permisos", "Probar en un grupo piloto y validar los resultados", "Actualizar a la vez todos los dispositivos sin copia"],
    correcta: 2,
    explicacion: "La correcta es Probar en un grupo piloto y validar los resultados porque realizar primero el despliegue en un número reducido de equipos permite detectar errores, comprobar la compatibilidad y verificar que la configuración funciona correctamente. Una vez validados los resultados, se puede extender progresivamente al resto de dispositivos, reduciendo el riesgo de fallos generalizados."
},
{
    enunciado: "¿Qué dato podría ser personal en un sistema de acceso al CPD?",
    opciones: ["La identidad asociada a una entrada registrada", "Una temperatura agregada sin identificación", "La potencia nominal de una fuente", "La humedad ambiental anónima"],
    correcta: 0,
    explicacion: "La correcta es La identidad asociada a una entrada registrada porque un registro de acceso que identifica a una persona y almacena información sobre sus entradas o salidas de un centro de procesamiento de datos (CPD) contiene datos personales. Esta información permite identificar y rastrear la actividad de una persona, por lo que debe protegerse conforme a la normativa de protección de datos."
},
{
    enunciado: "¿Cuándo se justifica afirmar que una automatización ha mejorado el servicio?",
    opciones: ["Cuando el fabricante lo promete sin datos", "Cuando un indicador comparable mejora antes y después", "Solo porque el producto sea nuevo", "Cuando aparecen más pantallas"],
    correcta: 1,
    explicacion: "La correcta es Cuando un indicador comparable mejora antes y después porque para demostrar que una automatización aporta beneficios es necesario medir indicadores objetivos, como el tiempo de resolución de incidencias, el número de errores o el consumo de recursos. Comparar estos datos antes y después de aplicar la automatización permite comprobar si realmente se ha producido una mejora."
},
{
    enunciado: "¿Qué tarea tiende a cambiar en el rol del administrador?",
    opciones: ["De revisar incidencias a prohibir tickets", "De medir servicios a no conservar registros", "De ejecutar acciones repetitivas a definir y supervisar procedimientos", "De administrar sistemas a no intervenir jamás"],
    correcta: 2,
    explicacion: "La correcta es De ejecutar acciones repetitivas a definir y supervisar procedimientos porque la automatización permite delegar tareas rutinarias en herramientas y scripts, haciendo que el administrador se centre cada vez más en diseñar procesos, supervisar su ejecución, analizar resultados y resolver situaciones que requieren conocimientos técnicos y capacidad de decisión."
},

// Unidad 2
{
    enunciado: "¿Qué es una tecnología digital habilitadora?",
    opciones: ["Una capacidad transversal sobre la que se construyen servicios digitales", "Una única aplicación de inventario", "Un documento PDF", "Un modelo de impresora específico"],
    correcta: 0,
    explicacion: "La correcta es Una capacidad transversal sobre la que se construyen servicios digitales porque las tecnologías habilitadoras digitales (THD) son herramientas y capacidades tecnológicas que permiten desarrollar nuevos productos, servicios y procesos digitales. Entre ellas se encuentran la inteligencia artificial, el Internet de las Cosas (IoT), la computación en la nube y el Big Data, que pueden aplicarse en numerosos sectores profesionales."
},
{
    enunciado: "¿Qué propiedad indica que IoT puede usarse en un hospital y en un CPD?",
    opciones: ["Transversalidad", "Obsolescencia obligatoria", "Dependencia exclusiva de ASIR", "Ausencia de interoperabilidad"],
    correcta: 0,
    explicacion: "La correcta es Transversalidad porque el Internet de las Cosas (IoT) es una tecnología que puede aplicarse en diferentes sectores y entornos profesionales. Por ejemplo, en un hospital permite monitorizar equipos médicos y pacientes, mientras que en un centro de procesamiento de datos (CPD) puede supervisar la temperatura, la humedad y el consumo energético."
},
{
    enunciado: "¿Por qué suelen potenciarse varias THD entre sí?",
    opciones: ["Porque no necesitan estándares", "Porque los datos captados requieren transporte, análisis y, en su caso, actuación", "Porque un sensor decide todo sin comunicaciones", "Porque la impresión 3D reemplaza las redes"],
    correcta: 1,
    explicacion: "La correcta es Porque los datos captados requieren transporte, análisis y, en su caso, actuación porque las tecnologías habilitadoras digitales se complementan para desarrollar soluciones más completas. Por ejemplo, los sensores IoT recopilan información, las redes permiten transmitirla, la computación en la nube facilita su almacenamiento y la inteligencia artificial puede analizarla para automatizar decisiones y acciones."
},
{
    enunciado: "¿Qué pregunta debe formularse antes de adoptar una THD?",
    opciones: ["Qué producto tiene más publicidad", "Cuántos logotipos puede mostrar el proveedor", "Qué problema resuelve y cómo se medirá su mejora", "Qué nombre es más llamativo"],
    correcta: 2,
    explicacion: "La correcta es Qué problema resuelve y cómo se medirá su mejora porque antes de implementar una tecnología habilitadora digital es fundamental identificar una necesidad concreta y establecer indicadores que permitan evaluar sus resultados. De esta forma, se puede comprobar si la tecnología realmente mejora la eficiencia, reduce costes, aumenta la productividad o soluciona el problema planteado."
},
{
    enunciado: "¿Cuál es la función principal de IoT en una sala técnica?",
    opciones: ["Capturar y comunicar variables físicas", "Sustituir toda supervisión humana", "Redactar contratos laborales", "Diseñar exclusivamente software de oficina"],
    correcta: 0,
    explicacion: "La correcta es Capturar y comunicar variables físicas porque el Internet de las Cosas (IoT) utiliza sensores y dispositivos conectados para recopilar información del entorno, como temperatura, humedad, consumo energético, presencia de agua o accesos a instalaciones. Estos datos pueden transmitirse a sistemas de monitorización para detectar anomalías y facilitar el control de las condiciones ambientales."
},
{
    enunciado: "¿Qué se puede medir con una sonda IoT en un rack?",
    opciones: ["La temperatura del entorno", "El contenido semántico de una factura", "El precio futuro de acciones", "La identidad del usuario sin sensor adecuado"],
    correcta: 0,
    explicacion: "La correcta es La temperatura del entorno porque una sonda IoT instalada en un rack permite medir variables físicas del ambiente, como la temperatura y, dependiendo del sensor, también la humedad. Esta información es especialmente importante en los centros de procesamiento de datos (CPD), ya que permite detectar problemas de refrigeración y prevenir el sobrecalentamiento de los servidores."
},
{
    enunciado: "¿En qué caso puede resultar útil blockchain en ASIR?",
    opciones: [
        "Controlar un ventilador sin sensores",
        "Configurar una impresora 3D",
        "Trazabilidad de retirada de discos entre varias entidades",
        "Medir la humedad directamente"
    ],
    correcta: 2,
    explicacion: "La correcta es la trazabilidad de retirada de discos entre varias entidades porque blockchain permite mantener un registro compartido, verificable y resistente a modificaciones. Esto facilita que distintas organizaciones, como una empresa, un gestor de residuos y un auditor, puedan comprobar el historial de retirada y destrucción de discos sin depender exclusivamente de una única entidad."
},
{
    enunciado: "¿Cuándo suele ser preferible una base de datos convencional a blockchain?",
    opciones: [
        "Cuando hay una sola organización responsable y de confianza",
        "Siempre que intervienen múltiples organizaciones desconfiadas",
        "Cuando se requiere consenso descentralizado obligatoriamente",
        "Cuando no existe ninguna autoridad"
    ],
    correcta: 0,
    explicacion: "La correcta es cuando hay una sola organización responsable y de confianza porque una base de datos convencional permite almacenar, consultar y modificar información de manera más sencilla y eficiente. Blockchain introduce una complejidad adicional para mantener registros compartidos y verificables entre diferentes participantes. Si existe una única entidad de confianza que controla los datos, normalmente no es necesario utilizar blockchain."
},
{
    enunciado: "¿Qué define un gemelo digital?",
    opciones: [
        "Una copia física impresa de un teclado",
        "Una réplica virtual alimentada con datos del sistema real para analizar escenarios",
        "Una fotografía estática del rack",
        "Un texto con el inventario de equipos"
    ],
    correcta: 1,
    explicacion: "La correcta es una réplica virtual alimentada con datos del sistema real para analizar escenarios porque un gemelo digital es una representación virtual de un objeto, sistema o proceso real que utiliza datos para reflejar su estado y simular su comportamiento. Esto permite analizar diferentes situaciones, anticipar posibles fallos y mejorar la toma de decisiones sin necesidad de intervenir directamente sobre el sistema físico."
},
{
    enunciado: "¿Cuál es un uso de gemelo digital en un CPD?",
    opciones: [
        "Etiquetar únicamente una carpeta",
        "Generar una contraseña por sorteo",
        "Simular un fallo de refrigeración antes de que ocurra",
        "Crear una cuenta de correo"
    ],
    correcta: 2,
    explicacion: "La correcta es simular un fallo de refrigeración antes de que ocurra porque un gemelo digital permite representar virtualmente el funcionamiento de un Centro de Procesamiento de Datos (CPD) y analizar posibles incidencias. Por ejemplo, se puede simular qué sucedería si falla el sistema de refrigeración, estudiar cómo afectaría a la temperatura de los servidores y planificar medidas preventivas para evitar daños o interrupciones del servicio."
},
{
    enunciado: "¿Una maqueta 3D estática es necesariamente un gemelo digital completo?",
    opciones: [
        "No, porque puede carecer de datos y relación con el sistema real",
        "Sí, basta que tenga tres dimensiones",
        "Sí, si se imprime en colores",
        "Sí, si tiene una puerta dibujada"
    ],
    correcta: 0,
    explicacion: "La correcta es no, porque puede carecer de datos y relación con el sistema real. Una maqueta 3D estática únicamente representa la apariencia de un objeto o instalación, mientras que un gemelo digital completo incorpora información del sistema real y permite representar su estado y analizar o simular su comportamiento. Por ejemplo, un modelo 3D de un CPD muestra la distribución de los servidores, pero un gemelo digital también puede utilizar datos de temperatura, consumo energético y funcionamiento para detectar problemas y simular situaciones."
},
{
    enunciado: "¿Qué significa que un producto tecnológico se vuelve informativo?",
    opciones: [
        "Que ya no puede sufrir incidencias",
        "Que expone datos de estado, uso y ciclo de vida",
        "Que deja de necesitar mantenimiento",
        "Que su precio se vuelve siempre cero"
    ],
    correcta: 1,
    explicacion: "La correcta es que expone datos de estado, uso y ciclo de vida porque un producto tecnológico informativo es capaz de proporcionar información sobre su propio funcionamiento mediante sensores, sistemas de monitorización y telemetría. Esto permite conocer su estado, detectar posibles fallos, analizar su utilización y planificar el mantenimiento. Por ejemplo, un servidor que informa de su temperatura, consumo energético y estado de los discos facilita la supervisión y prevención de incidencias."
},
{
    enunciado: "¿Qué significa servitización en sistemas?",
    opciones: [
        "Vender solo tornillos y cables",
        "No registrar niveles de servicio",
        "Ofrecer servicios continuos asociados a infraestructura y equipos",
        "Dejar de prestar soporte"
    ],
    correcta: 2,
    explicacion: "La correcta es ofrecer servicios continuos asociados a infraestructura y equipos porque la servitización consiste en pasar de vender únicamente productos tecnológicos a proporcionar servicios asociados a ellos. Estos servicios pueden incluir mantenimiento, soporte técnico, copias de seguridad, monitorización y garantías de disponibilidad. Por ejemplo, en lugar de comprar un servidor y administrarlo por cuenta propia, una empresa puede contratar un servicio que incluya el servidor, su mantenimiento y la asistencia técnica."
},
{
    enunciado: "¿Cuál es un ejemplo de precio asociado al servicio digital?",
    opciones: [
        "Cobro por uso o por nivel de servicio acordado",
        "Un único precio sin relación con nada y obligatorio",
        "Cobro exclusivamente por kilogramo de cable",
        "Precio calculado por número de impresoras 3D"
    ],
    correcta: 0,
    explicacion: "La correcta es cobro por uso o por nivel de servicio acordado porque los servicios digitales pueden establecer sus precios en función de los recursos consumidos, la capacidad contratada o las garantías de servicio. Por ejemplo, un proveedor de almacenamiento en la nube puede cobrar según los gigabytes utilizados, mientras que un servicio de alojamiento de servidores puede establecer diferentes tarifas según la disponibilidad y el soporte garantizados mediante un SLA (Acuerdo de Nivel de Servicio)."
},
{
    enunciado: "¿Qué permite un configurador de servicios?",
    opciones: [
        "Elegir capacidad, respaldo y asistencia con condiciones visibles",
        "Impedir comparar opciones",
        "Borrar el contrato del cliente",
        "Hacer automáticamente indistinguibles todas las ofertas"
    ],
    correcta: 0,
    explicacion: "La correcta es elegir capacidad, respaldo y asistencia con condiciones visibles porque un configurador de servicios permite al cliente personalizar una oferta tecnológica según sus necesidades antes de contratarla. Por ejemplo, una empresa puede seleccionar la capacidad de almacenamiento, la frecuencia de las copias de seguridad, el nivel de soporte técnico y las garantías de disponibilidad. De esta manera, puede comparar las diferentes opciones, conocer sus condiciones y contratar únicamente los servicios que necesita."
},
{
    enunciado: "¿Cuándo una THD mejora de verdad la experiencia del cliente?",
    opciones: [
        "Cuando las alertas son siempre ignoradas",
        "Cuando elimina una dificultad observable para el usuario",
        "Cuando aumenta complejidad sin beneficio",
        "Cuando el panel jamás se utiliza"
    ],
    correcta: 1,
    explicacion: "La correcta es cuando elimina una dificultad observable para el usuario porque una Tecnología Habilitadora Digital (THD) debe aportar una mejora real y medible en la experiencia del cliente. No basta con incorporar tecnología avanzada, sino que esta debe resolver problemas, facilitar tareas o mejorar la calidad del servicio. Por ejemplo, un sistema de monitorización que detecta incidencias antes de que afecten al usuario mejora la disponibilidad del servicio y reduce las interrupciones."
},
{
    enunciado: "En el plano de negocio, ¿qué aporta el análisis de datos?",
    opciones: [
        "La apertura manual de puertas",
        "La sustitución de toda contabilidad",
        "Información sobre costes, consumo y decisiones de inversión",
        "Solo intervención física en racks"
    ],
    correcta: 2,
    explicacion: "La correcta es información sobre costes, consumo y decisiones de inversión porque el análisis de datos permite conocer cómo se utilizan los recursos tecnológicos y cuánto cuesta mantenerlos. Esta información ayuda a las empresas a optimizar gastos, dimensionar correctamente los servicios y decidir cuándo invertir en nuevos equipos o infraestructuras. Por ejemplo, analizar el consumo energético y la utilización de los servidores permite determinar si conviene ampliar la capacidad o mejorar la eficiencia de los equipos existentes."
},
{
    enunciado: "En el plano operativo, ¿qué aporta la automatización?",
    opciones: [
        "Ejecución de copias, configuraciones y respuesta a incidencias",
        "Únicamente campañas publicitarias",
        "Solo estimación de beneficios futuros",
        "Solo diseño del logotipo"
    ],
    correcta: 0,
    explicacion: "La correcta es ejecución de copias, configuraciones y respuesta a incidencias porque la automatización permite realizar tareas técnicas de forma programada y siguiendo procedimientos establecidos. En la administración de sistemas se utiliza para ejecutar copias de seguridad, configurar servidores, instalar actualizaciones y responder automáticamente a determinados problemas. Esto reduce el trabajo manual, disminuye los errores humanos y mejora la eficiencia y continuidad de los servicios."
},
{
    enunciado: "¿Qué representa el caso del pico de consumo por las copias?",
    opciones: [
        "La convergencia entre telemetría, análisis económico y cambio operativo",
        "Una prueba exclusiva de diseño gráfico",
        "Un proceso de impresión 3D",
        "Una aplicación de blockchain obligatoria"
    ],
    correcta: 0,
    explicacion: "La correcta es la convergencia entre telemetría, análisis económico y cambio operativo porque este caso demuestra cómo diferentes tecnologías y áreas de gestión pueden trabajar conjuntamente para mejorar un servicio. Primero, la telemetría permite detectar un aumento del consumo energético durante las copias de seguridad. Después, el análisis económico ayuda a valorar su impacto en los costes. Finalmente, se modifican los horarios de ejecución de las copias para intentar reducir el consumo o aprovechar tarifas eléctricas más económicas, comprobando posteriormente si se ha conseguido una mejora."
},
{
    enunciado: "¿Qué tipo de empresa presta servicios gestionados?",
    opciones: [
        "Una que administra solo su propio correo personal",
        "Una que supervisa y mantiene infraestructura de clientes con acuerdos de servicio",
        "Una que vende únicamente papel",
        "Una que rechaza soporte remoto"
    ],
    correcta: 1,
    explicacion: "La correcta es una que supervisa y mantiene infraestructura de clientes con acuerdos de servicio porque un proveedor de servicios gestionados (MSP) se encarga de administrar, monitorizar y mantener los sistemas informáticos de otras empresas. Estos servicios pueden incluir mantenimiento de servidores, gestión de redes, copias de seguridad, ciberseguridad y soporte técnico. Normalmente se establecen acuerdos de nivel de servicio (SLA) que definen las responsabilidades del proveedor, los tiempos de respuesta y las garantías de disponibilidad."
},
{
    enunciado: "¿Qué servicio se relaciona con continuidad de negocio?",
    opciones: [
        "Solo diseño de soportes decorativos",
        "Eliminar las pruebas de restauración",
        "Copias verificadas y capacidad de recuperación",
        "Únicamente elaboración de carteles"
    ],
    correcta: 2,
    explicacion: "La correcta es copias verificadas y capacidad de recuperación porque la continuidad de negocio busca garantizar que una organización pueda mantener o restablecer sus servicios esenciales después de una incidencia. Para conseguirlo, es fundamental realizar copias de seguridad, comprobar periódicamente que pueden restaurarse y disponer de procedimientos de recuperación. Por ejemplo, si un servidor sufre una avería, contar con copias verificadas permite recuperar los datos y restablecer el servicio dentro de los plazos previstos."
},
{
    enunciado: "¿Qué aspecto de una mejora tecnológica debe medirse?",
    opciones: [
        "Un indicador antes y después con reglas equivalentes",
        "Solo el nombre del fabricante",
        "El número de diapositivas disponibles",
        "El tamaño del logotipo"
    ],
    correcta: 0,
    explicacion: "La correcta es un indicador antes y después con reglas equivalentes porque para demostrar que una mejora tecnológica realmente funciona es necesario comparar resultados mediante indicadores medibles y utilizando las mismas condiciones de evaluación. Por ejemplo, si se instala un nuevo sistema de almacenamiento, se puede medir el tiempo de acceso a los archivos antes y después de la instalación. De esta manera, es posible comprobar objetivamente si la mejora ha reducido los tiempos de respuesta o aumentado el rendimiento."
},
{
    enunciado: "¿Qué significa MTTR en un contexto de operación?",
    opciones: [
        "Memoria temporal de un robot",
        "Tiempo medio de reparación o recuperación, según su definición operativa",
        "Tamaño máximo del rack",
        "Número total de routers"
    ],
    correcta: 1,
    explicacion: "La correcta es tiempo medio de reparación o recuperación porque MTTR (Mean Time To Repair o Mean Time To Recovery, según el contexto) es un indicador que mide el tiempo medio necesario para reparar una avería o restablecer un servicio después de una incidencia. Se calcula dividiendo el tiempo total empleado en las reparaciones o recuperaciones entre el número de incidencias correspondientes. Por ejemplo, si tres averías tardan 2, 3 y 4 horas en resolverse, el MTTR es de 3 horas. Cuanto menor sea este indicador, más rápida será la capacidad de respuesta y recuperación del servicio."
},
{
    enunciado: "¿Qué ventaja ambiental puede tener la virtualización?",
    opciones: [
        "Suprimir toda refrigeración necesaria",
        "Eliminar siempre la electricidad consumida",
        "Reducir máquinas físicas ociosas mediante consolidación",
        "Garantizar un impacto ambiental nulo"
    ],
    correcta: 2,
    explicacion: "La correcta es reducir máquinas físicas ociosas mediante consolidación porque la virtualización permite ejecutar varias máquinas virtuales dentro de un mismo servidor físico, aprovechando mejor sus recursos. Esto puede reducir la cantidad de equipos necesarios, el consumo eléctrico y las necesidades de refrigeración. Por ejemplo, en lugar de mantener cinco servidores físicos que utilizan pocos recursos, una empresa puede consolidar sus servicios en uno o varios servidores mediante máquinas virtuales, disminuyendo potencialmente su impacto ambiental."
},
{
    enunciado: "¿Qué impacto ambiental negativo debe contabilizarse?",
    opciones: [
        "Energía de centros de datos y refrigeración",
        "Solo el papel ahorrado",
        "Únicamente los kilómetros evitados",
        "Ninguno porque es digital"
    ],
    correcta: 0,
    explicacion: "La correcta es energía de centros de datos y refrigeración porque las tecnologías digitales también generan impactos ambientales, aunque muchos de sus procesos no requieran materiales físicos visibles para el usuario. Los centros de datos consumen electricidad para alimentar servidores, sistemas de almacenamiento, redes y equipos de refrigeración. Además, la fabricación y eliminación de dispositivos electrónicos consume recursos y genera residuos. Por tanto, para evaluar correctamente la sostenibilidad de una solución digital es necesario considerar tanto sus beneficios ambientales como los recursos que consume."
},
{
    enunciado: "¿Qué condición debe cumplir una afirmación ambiental comercial?",
    opciones: [
        "Ser veraz y respaldarse en datos demostrables",
        "Bastar con un eslogan",
        "No conservar ninguna medición",
        "Prometer siempre cero emisiones"
    ],
    correcta: 0,
    explicacion: "La correcta es ser veraz y respaldarse en datos demostrables porque las afirmaciones ambientales utilizadas para promocionar productos o servicios deben basarse en información objetiva, verificable y suficientemente documentada. No basta con afirmar que un producto es ecológico o sostenible sin aportar pruebas. Por ejemplo, si una empresa asegura que su nueva infraestructura reduce el consumo energético un 30 %, debe disponer de mediciones que permitan demostrar esa reducción. Esto ayuda a evitar el greenwashing o blanqueo ecológico, que consiste en presentar una imagen ambiental engañosa de un producto o empresa."
},
{
    enunciado: "¿Qué característica del cloud computing permite crear una máquina virtual desde una consola sin esperar una intervención manual del proveedor?",
    opciones: ["Medición del consumo", "Acceso por red", "Autoservicio bajo demanda", "Puesta en común de recursos"],
    correcta: 2,
    explicacion: "La correcta es Autoservicio bajo demanda porque esta característica del cloud computing permite a los usuarios aprovisionar recursos informáticos, como máquinas virtuales, almacenamiento o servidores, de forma automática y sin necesidad de intervención humana del proveedor. Esto facilita desplegar servicios de manera rápida y autónoma."
},
{
    enunciado: "Una empresa necesita aumentar la capacidad de sus servidores durante una migración y reducirla al finalizar. ¿Qué característica utiliza?",
    opciones: ["Elasticidad", "Cautividad tecnológica", "Residencia de los datos", "Virtualización de la red"],
    correcta: 0,
    explicacion: "La correcta es Elasticidad porque permite aumentar o reducir los recursos informáticos en función de las necesidades de cada momento. Por ejemplo, una empresa puede contratar temporalmente más capacidad de procesamiento durante una migración y liberarla cuando termine. Esto evita mantener recursos innecesarios y permite optimizar los costes."
},
{
    enunciado: "¿Qué modelo contrataría un técnico que quiere administrar el sistema operativo de una máquina virtual y publicar en ella un servidor web?",
    opciones: ["SaaS", "PaaS", "CDN", "IaaS"],
    correcta: 3,
    explicacion: "La correcta es IaaS (Infrastructure as a Service) porque este modelo proporciona infraestructura virtualizada, como máquinas virtuales, redes y almacenamiento, mientras que el cliente administra el sistema operativo y las aplicaciones instaladas. Por ejemplo, el técnico puede configurar Linux e instalar Apache o Nginx para publicar un servidor web. En PaaS el proveedor gestiona también el sistema operativo y en SaaS se ofrece una aplicación lista para utilizar."
},
{
    enunciado: "¿Qué servicio corresponde a PaaS?",
    opciones: ["Una aplicación de correo lista para utilizar", "Un sistema de tickets completo en línea", "Un sistema gestor de bases de datos gestionado por el proveedor", "Una VM en la que el técnico instala el sistema operativo"],
    correcta: 2,
    explicacion: "La correcta es Un sistema gestor de bases de datos gestionado por el proveedor porque PaaS (Platform as a Service) proporciona una plataforma gestionada sobre la que los clientes pueden desarrollar y ejecutar aplicaciones sin administrar directamente la infraestructura ni el sistema operativo. Un servicio de bases de datos gestionado puede considerarse PaaS porque el proveedor se encarga del mantenimiento y la administración de la plataforma, mientras que el cliente gestiona sus datos y su utilización."
},
{
    enunciado: "En un sistema de tickets SaaS, ¿qué tarea sigue correspondiendo al administrador del cliente?",
    opciones: ["Actualizar el hipervisor del proveedor", "Gestionar usuarios, permisos y contenidos", "Sustituir los discos físicos del proveedor", "Instalar el sistema operativo que aloja la aplicación"],
    correcta: 1,
    explicacion: "La correcta es Gestionar usuarios, permisos y contenidos porque en el modelo SaaS (Software as a Service) el proveedor administra la infraestructura, el sistema operativo y la aplicación. Sin embargo, el cliente sigue siendo responsable de configurar los usuarios, asignar permisos, gestionar los contenidos y controlar los accesos dentro del servicio contratado."
},
{
    enunciado: "¿Qué modelo de despliegue combina una nube de uso exclusivo con servicios de una nube pública?",
    opciones: ["Nube híbrida", "Nube pública", "Multinube exclusivamente pública", "Nube privada"],
    correcta: 0,
    explicacion: "La correcta es Nube híbrida porque este modelo combina una infraestructura de nube privada, utilizada exclusivamente por una organización, con servicios de nube pública ofrecidos por proveedores externos. Esto permite mantener determinados datos o aplicaciones en un entorno privado y aprovechar la escalabilidad y los recursos de la nube pública cuando sea necesario."
},
{
    enunciado: "Una empresa utiliza dos proveedores de nube pública para reducir su dependencia de uno solo. ¿Cómo se denomina esta estrategia?",
    opciones: ["Nube híbrida necesariamente", "Nube de uso exclusivo", "Multinube", "Nube privada"],
    correcta: 2,
    explicacion: "La correcta es Multinube porque esta estrategia consiste en utilizar servicios de dos o más proveedores de nube, como AWS, Microsoft Azure o Google Cloud. Su objetivo puede ser reducir la dependencia de un único proveedor, mejorar la disponibilidad y aprovechar las ventajas específicas de cada plataforma. No debe confundirse con la nube híbrida, que combina infraestructuras privadas y públicas."
},
{
    enunciado: "¿Qué debe tener en cuenta el administrador al elegir la región de alojamiento de un servicio?",
    opciones: ["Solo la cantidad de máquinas virtuales disponibles", "La latencia y la ubicación de los datos, incluidas las copias y el soporte", "Únicamente el coste de la licencia", "Únicamente la velocidad de la red local"],
    correcta: 1,
    explicacion: "La correcta es La latencia y la ubicación de los datos, incluidas las copias y el soporte porque la región de alojamiento influye en el tiempo de respuesta de los servicios y en el lugar donde se almacenan y tratan los datos. También es importante conocer dónde se guardan las copias de seguridad y desde dónde puede acceder el personal de soporte, especialmente para cumplir los requisitos de protección de datos y residencia de la información."
},
{
    enunciado: "¿Qué función de la nube se estaría usando cuando se comparte un documento con un esquema de red estableciendo permisos diferentes para cada cliente?",
    opciones: ["Distribución de contenido público mediante CDN", "Alojamiento de servidores de aplicaciones", "Procesamiento masivo de métricas", "Intercambio de información"],
    correcta: 3,
    explicacion: "La correcta es Intercambio de información porque los servicios en la nube permiten almacenar y compartir documentos, esquemas de red y procedimientos entre diferentes usuarios u organizaciones. Mediante permisos y controles de acceso, el administrador puede determinar qué información puede consultar o modificar cada cliente, garantizando que solamente acceda a los recursos autorizados."
},
{
    enunciado: "¿Qué función se utiliza al cruzar el histórico de tickets con las métricas de rendimiento de todos los servidores?",
    opciones: ["Intercambio de documentos", "Gestión de permisos de carpetas", "Procesamiento de datos", "Distribución de archivos estáticos"],
    correcta: 2,
    explicacion: "La correcta es Procesamiento de datos porque analizar conjuntamente el historial de incidencias y las métricas de rendimiento de los servidores permite identificar patrones, detectar problemas recurrentes y obtener información útil para tomar decisiones. La nube proporciona recursos de procesamiento para analizar grandes cantidades de datos y mejorar la gestión de los sistemas."
},
{
    enunciado: "¿Cuál es la finalidad principal de una CDN en el portal web de un cliente con visitantes de distintas regiones?",
    opciones: ["Aumentar el número de peticiones que llegan al origen", "Servir recursos desde nodos cercanos y reducir la carga del origen", "Administrar las cuentas de los técnicos", "Sustituir la base de datos por una copia local"],
    correcta: 1,
    explicacion: "La correcta es Servir recursos desde nodos cercanos y reducir la carga del origen porque una CDN (Content Delivery Network) es una red de servidores distribuidos geográficamente que almacena copias de contenidos web, como imágenes, vídeos y archivos estáticos. Cuando un usuario accede a una página, la CDN puede entregar esos recursos desde un servidor cercano, reduciendo la latencia y las peticiones al servidor de origen."
},
{
    enunciado: "Cuando un nodo CDN dispone de una copia válida de una imagen solicitada, ¿qué ocurre normalmente?",
    opciones: ["El nodo entrega la copia sin solicitarla de nuevo al origen", "El navegador debe conectarse directamente al origen", "El nodo elimina la copia antes de servirla", "El nodo solicita la imagen al origen en cada petición"],
    correcta: 0,
    explicacion: "La correcta es El nodo entrega la copia sin solicitarla de nuevo al origen porque una CDN utiliza mecanismos de caché para almacenar temporalmente los recursos solicitados. Si el nodo dispone de una copia válida de la imagen, puede enviarla directamente al usuario sin consultar nuevamente al servidor de origen. Esto se conoce como cache hit y permite reducir la latencia, el consumo de ancho de banda y la carga del servidor principal."
},
{
    enunciado: "Se cambia el logotipo de un portal, pero la CDN sigue entregando la imagen anterior porque su TTL no ha vencido. ¿Qué acción permite actualizar la copia?",
    opciones: ["Cambiar los permisos de los técnicos", "Ampliar el TTL de la imagen antigua", "Purgar la caché del recurso", "Aumentar las licencias del servidor"],
    correcta: 2,
    explicacion: "La correcta es Purgar la caché del recurso porque una CDN almacena copias temporales de los contenidos durante un tiempo determinado por el TTL (Time To Live). Si se modifica una imagen antes de que expire ese tiempo, la CDN puede seguir mostrando la versión antigua. Purgar la caché invalida la copia almacenada y permite obtener la versión actualizada desde el servidor de origen."
},
{
    enunciado: "Un controlador local activa la climatización del CPD al detectar sobrecalentamiento, sin esperar una respuesta del proveedor cloud. ¿Qué enfoque aplica?",
    opciones: ["Procesamiento centralizado en la nube", "Edge computing", "Distribución mediante CDN", "Alojamiento SaaS"],
    correcta: 1,
    explicacion: "La correcta es Edge computing porque este modelo procesa los datos cerca del lugar donde se generan, sin depender de un servidor remoto en la nube. En este caso, el controlador local detecta el aumento de temperatura y activa inmediatamente la climatización del CPD. Esto reduce la latencia y permite responder rápidamente incluso cuando existe un problema de conectividad con la nube."
},
{
    enunciado: "Un servidor de la sede reúne las lecturas de veinte sensores y las filtra antes de enviarlas a la nube. ¿Qué nivel describe mejor este caso?",
    opciones: ["Fog computing", "Mist computing", "Cloud computing centralizado", "SaaS"],
    correcta: 0,
    explicacion: "La correcta es Fog computing porque este modelo utiliza dispositivos intermedios, como servidores locales o pasarelas, para recopilar, procesar y filtrar datos procedentes de múltiples sensores antes de enviarlos a la nube. De esta manera, se reduce el tráfico de red y se distribuye el procesamiento entre los dispositivos y la infraestructura cloud. A diferencia del Mist computing, el procesamiento no se realiza directamente en cada sensor."
},
{
    enunciado: "¿Qué ejemplo corresponde específicamente a mist computing?",
    opciones: ["Un CPD remoto analiza las métricas anuales", "Una pasarela agrega datos de varios sensores", "Un servidor local procesa los registros de una sede", "Un sensor detecta un umbral y genera una alerta por sí mismo"],
    correcta: 3,
    explicacion: "La correcta es Un sensor detecta un umbral y genera una alerta por sí mismo porque Mist computing consiste en realizar operaciones de procesamiento directamente en los dispositivos más cercanos al origen de los datos, como sensores y actuadores IoT. En este caso, el propio sensor analiza la información y toma una decisión sin depender de una pasarela, un servidor local o la nube. Fog computing, en cambio, suele utilizar dispositivos intermedios para procesar los datos."
},
{
    enunciado: "Una cámara cuenta personas localmente y envía a la nube solo el número de entradas, descartando las imágenes. ¿Qué principio favorece?",
    opciones: ["Cautividad tecnológica", "Portabilidad del proveedor", "Medición del consumo", "Minimización de datos"],
    correcta: 3,
    explicacion: "La correcta es Minimización de datos porque este principio, recogido en el RGPD, establece que solo deben recopilarse y tratarse los datos personales adecuados, pertinentes y necesarios para una finalidad concreta. En este caso, la cámara procesa las imágenes localmente y únicamente envía a la nube el número de personas contabilizadas, evitando transmitir imágenes que podrían permitir identificar a los usuarios y reduciendo los riesgos para su privacidad."
},
{
    enunciado: "¿Qué documento establece los compromisos de disponibilidad y las compensaciones por incumplimiento de un servicio cloud?",
    opciones: ["El registro de tickets", "El SLA", "El inventario de activos", "El informe de FinOps"],
    correcta: 1,
    explicacion: "La correcta es El SLA porque un Acuerdo de Nivel de Servicio (Service Level Agreement) es un documento que establece los compromisos entre el proveedor y el cliente sobre la calidad y disponibilidad del servicio. Puede incluir porcentajes de disponibilidad, tiempos de respuesta, procedimientos de soporte y compensaciones, como créditos de servicio, cuando el proveedor incumple los niveles acordados."
},
{
    enunciado: "¿Qué es el vendor lock-in o cautividad tecnológica?",
    opciones: ["La separación física de las zonas de disponibilidad", "La dificultad de migrar por depender de tecnologías de un proveedor", "La capacidad de ampliar y reducir recursos", "La obligación de medir el consumo de la infraestructura"],
    correcta: 1,
    explicacion: "La correcta es La dificultad de migrar por depender de tecnologías de un proveedor porque el vendor lock-in ocurre cuando una organización depende tanto de los servicios, herramientas o formatos específicos de un proveedor que cambiar a otro resulta complicado o costoso. Esta dependencia puede reducir la flexibilidad y aumentar los costes de migración. Para evitarla, pueden utilizarse estándares abiertos, tecnologías portables y estrategias multinube."
},
{
    enunciado: "Una clínica encarga a Ébano la administración de sus sistemas, y Ébano contrata un proveedor cloud para alojar los datos de la clínica. ¿Cuál es la relación correcta?",
    opciones: ["Ébano es responsable, la clínica encargada y el cloud subencargado", "La clínica es responsable, el cloud encargado y Ébano subencargado", "El cloud es responsable, Ébano encargado y la clínica subencargada", "La clínica es responsable, Ébano encargado y el cloud subencargado"],
    correcta: 3,
    explicacion: "La correcta es La clínica es responsable, Ébano encargado y el cloud subencargado porque, según el RGPD, el responsable del tratamiento determina para qué y cómo se tratan los datos personales. En este caso, la clínica es la responsable porque decide la finalidad del tratamiento. Ébano actúa como encargado al administrar los sistemas por cuenta de la clínica, mientras que el proveedor cloud es subencargado porque presta servicios de alojamiento contratados por Ébano para ese tratamiento."
},
{
    enunciado: "¿Qué artículo del RGPD regula el contrato de encargo del tratamiento con un proveedor que trata datos por cuenta de la empresa?",
    opciones: ["Artículo 28", "Artículo 33", "Artículo 30", "Artículo 5 exclusivamente"],
    correcta: 0,
    explicacion: "La correcta es Artículo 28 porque este artículo del Reglamento General de Protección de Datos (RGPD) regula las relaciones entre el responsable y el encargado del tratamiento. Establece que el tratamiento realizado por un proveedor debe estar regulado mediante un contrato u otro acto jurídico que determine sus obligaciones, las medidas de seguridad, la confidencialidad y las condiciones para recurrir a subencargados. El artículo 30 regula el registro de actividades y el 33 la notificación de violaciones de seguridad de datos personales."
},
{
    enunciado: "Si un servicio cloud implica transferir datos personales fuera del Espacio Económico Europeo, ¿qué debe comprobarse?",
    opciones: ["Que el proveedor cobre por consumo", "Que el TTL de sus recursos sea corto", "Que exista un mecanismo válido conforme al capítulo V del RGPD", "Que el servicio sea SaaS y no IaaS"],
    correcta: 2,
    explicacion: "La correcta es Que exista un mecanismo válido conforme al capítulo V del RGPD porque las transferencias internacionales de datos personales fuera del Espacio Económico Europeo deben cumplir las garantías establecidas en el Reglamento General de Protección de Datos. Entre los mecanismos permitidos se encuentran las decisiones de adecuación de la Comisión Europea y las cláusulas contractuales tipo, cuando correspondan. El objetivo es garantizar que los datos personales mantengan un nivel de protección adecuado."
},
{
    enunciado: "¿Qué actuación corresponde a FinOps?",
    opciones: ["Configurar sensores para actuar localmente", "Purgar una copia de caché", "Registrar direcciones IP en una CDN", "Etiquetar recursos por cliente y revisar periódicamente la factura cloud"],
    correcta: 3,
    explicacion: "La correcta es Etiquetar recursos por cliente y revisar periódicamente la factura cloud porque FinOps es una metodología de gestión financiera de los servicios en la nube que busca controlar y optimizar los costes. Etiquetar recursos permite identificar qué cliente, departamento o proyecto genera cada gasto, mientras que revisar las facturas facilita detectar recursos infrautilizados, consumos innecesarios y oportunidades de ahorro."
},
{
    enunciado: "¿Qué mide el PUE de un centro de datos?",
    opciones: ["Energía renovable dividida por energía total", "Energía total del centro dividida por energía de los equipos TI", "Coste energético por número de usuarios", "Energía de los equipos TI dividida por energía total"],
    correcta: 1,
    explicacion: "La correcta es Energía total del centro dividida por energía de los equipos TI porque el PUE (Power Usage Effectiveness) es un indicador que mide la eficiencia energética de un centro de datos. Se calcula dividiendo la energía total consumida por el CPD entre la energía utilizada por los equipos informáticos. Cuanto más próximo a 1 sea el PUE, mayor será la eficiencia energética, ya que significará que se consume menos energía adicional en refrigeración y otros sistemas auxiliares."
},
{
    enunciado: "¿Qué medida permite comprobar que una copia de seguridad cloud sirve realmente para recuperar un servicio?",
    opciones: ["Revisar solamente el importe de la factura", "Mantener la copia sin probarla hasta que haya una caída", "Aumentar el número de usuarios del servicio", "Realizar una prueba de restauración"],
    correcta: 3,
    explicacion: "La correcta es Realizar una prueba de restauración porque la existencia de una copia de seguridad no garantiza que los datos y servicios puedan recuperarse correctamente. Es necesario realizar restauraciones periódicas en un entorno de prueba y verificar que los archivos, aplicaciones y configuraciones funcionan. Esto permite detectar errores antes de que ocurra una incidencia real."
},
{
    enunciado: "¿Qué debe conservar la empresa para poder migrar los datos si falla su proveedor?",
    opciones: ["Exportaciones periódicas en formatos abiertos bajo su control", "Únicamente el contrato de nivel de servicio", "Solo los enlaces a los archivos del proveedor", "Únicamente el inventario de las licencias"],
    correcta: 0,
    explicacion: "La correcta es Exportaciones periódicas en formatos abiertos bajo su control porque disponer de copias de los datos en formatos abiertos y accesibles facilita su recuperación y traslado a otro proveedor. Esta medida reduce la cautividad tecnológica (vendor lock-in) y permite mantener la continuidad del negocio si el proveedor cloud deja de prestar servicio, sufre una avería o se decide cambiar de plataforma."
},
{
    enunciado: "¿Qué norma citada en la unidad refuerza el cambio de proveedor de servicios de tratamiento de datos y la recuperación de la información?",
    opciones: ["Artículo 33 del RGPD", "Artículo 30 del RGPD", "Reglamento (UE) 2023/2854, Reglamento de Datos", "Artículo 33 de la LOPDGDD"],
    correcta: 2,
    explicacion: "La correcta es Reglamento (UE) 2023/2854, Reglamento de Datos porque esta normativa europea, conocida como Data Act, establece medidas para facilitar el cambio entre proveedores de servicios de tratamiento de datos, incluidos determinados servicios cloud. Busca reducir las barreras técnicas y contractuales que dificultan las migraciones, mejorar la portabilidad de los datos y evitar la dependencia excesiva de un único proveedor."
},
{
    enunciado: "Según el ejemplo de Ébano, ¿por qué puede resultar rentable contratar nube cuando la carga de trabajo es variable?",
    opciones: ["Porque las facturas cloud son siempre inferiores", "Porque la infraestructura propia no tiene costes fijos", "Porque el proveedor garantiza un consumo idéntico cada mes", "Porque se contrata capacidad según la demanda sin mantener el máximo todo el año"],
    correcta: 3,
    explicacion: "La correcta es Porque se contrata capacidad según la demanda sin mantener el máximo todo el año porque el cloud computing permite aumentar o reducir los recursos contratados según las necesidades de cada momento, gracias a su elasticidad. Esto evita tener que comprar y mantener durante todo el año una infraestructura dimensionada para los picos máximos de trabajo. Sin embargo, el ahorro dependerá del consumo real y de una correcta gestión de los costes."
},




/* Preguntas no vistas en clase
Unidad 1
{
    enunciado: "¿Qué herramienta es apropiada para monitorizar CPU y espacio en disco?",
    opciones: ["Zabbix", "FreeCAD", "PrusaSlicer", "Blender"],
    correcta: 0,
    explicacion: "La correcta es Zabbix porque es una herramienta de monitorización de sistemas y redes que permite supervisar métricas como el uso de CPU, memoria RAM y espacio en disco. Además, permite configurar alertas automáticas cuando se superan determinados umbrales, facilitando la detección y prevención de problemas en los servidores."
},
{
    enunciado: "¿Para qué se utiliza Grafana?",
    opciones: ["Para visualizar métricas y construir paneles", "Para imprimir piezas en 3D", "Para emitir tarjetas RFID", "Para mantener el SAI físicamente"],
    correcta: 0,
    explicacion: "La correcta es Para visualizar métricas y construir paneles porque Grafana es una herramienta de visualización y análisis de datos que permite crear paneles interactivos con gráficos, estadísticas y métricas obtenidas de diferentes fuentes. Se utiliza especialmente para supervisar el rendimiento de servidores, redes y aplicaciones en tiempo real."
},
{
    enunciado: "¿Cuál es la función principal de GLPI en un servicio técnico?",
    opciones: ["Regular la temperatura física", "Gestionar incidencias, activos y solicitudes", "Modelar piezas CAD", "Simular mundos virtuales"],
    correcta: 1,
    explicacion: "La correcta es Gestionar incidencias, activos y solicitudes porque GLPI es una herramienta de gestión de servicios informáticos (ITSM) que permite registrar y hacer seguimiento de incidencias, administrar inventarios de equipos y gestionar solicitudes de soporte técnico, facilitando la organización y el mantenimiento de los recursos informáticos."
},
{
    enunciado: "¿Qué es una CMDB?",
    opciones: ["Un controlador de climatización", "Una plataforma de impresión 3D", "Una base de información sobre activos y sus relaciones", "Una copia de seguridad de la RAM"],
    correcta: 2,
    explicacion: "La correcta es Una base de información sobre activos y sus relaciones porque una CMDB (Base de Datos de Gestión de la Configuración) permite registrar y organizar los componentes de una infraestructura informática, como servidores, redes, aplicaciones y servicios, además de identificar las relaciones y dependencias entre ellos para facilitar su administración."
},
{
    enunciado: "¿Qué aplicación está orientada a describir y gestionar recursos de red como inventario?",
    opciones: ["NetBox", "Cura", "Unity", "AutoFirma"],
    correcta: 0,
    explicacion: "La correcta es NetBox porque es una herramienta de documentación y gestión de infraestructuras de red que permite mantener un inventario organizado de dispositivos, direcciones IP, conexiones, racks y otros recursos, facilitando la planificación y administración de las redes informáticas."
},
{
    enunciado: "¿Qué herramienta permite configurar múltiples servidores de forma repetible?",
    opciones: ["Ansible", "Blender", "Grafana únicamente", "Un visor PDF"],
    correcta: 0,
    explicacion: "La correcta es Ansible porque es una herramienta de automatización que permite administrar y configurar múltiples servidores mediante archivos de configuración llamados playbooks. Estos describen las tareas que deben ejecutarse, garantizando configuraciones consistentes, repetibles y reduciendo los errores derivados de la intervención manual."
},
{
    enunciado: "¿Qué hace una herramienta como Terraform?",
    opciones: ["Convertir modelos en capas de impresión", "Reemplazar un firewall físico", "Declarar y aprovisionar infraestructura como código", "Detectar humo con sensor físico"],
    correcta: 2,
    explicacion: "La correcta es Declarar y aprovisionar infraestructura como código porque Terraform es una herramienta de infraestructura como código (IaC) que permite definir, crear y gestionar recursos informáticos, como servidores, redes y servicios en la nube, mediante archivos de configuración. Esto facilita automatizar despliegues, reproducir infraestructuras y mantener configuraciones consistentes."
},
{
    enunciado: "¿Qué hace un profesional FinOps?",
    opciones: ["Gestiona exclusivamente certificados de identidad", "Optimiza costes y consumo de recursos en la nube", "Diseña exclusivamente circuitos eléctricos", "Ejecuta únicamente tareas de impresión"],
    correcta: 1,
    explicacion: "La correcta es Optimiza costes y consumo de recursos en la nube porque FinOps es una metodología de gestión financiera de servicios en la nube que busca controlar y optimizar el gasto tecnológico. Un profesional FinOps analiza el consumo de recursos, identifica costes innecesarios y colabora con los equipos técnicos y financieros para mejorar la eficiencia y tomar decisiones presupuestarias fundamentadas."
},

Unidad 2
{
    enunciado: "¿Qué papel tiene MQTT en soluciones de sensores?",
    opciones: ["Reemplazar un sensor térmico", "Intercambiar mensajes entre dispositivos y servicios", "Convertir modelos 3D en plástico", "Crear cuentas de dominio por sí mismo"],
    correcta: 1,
    explicacion: "La correcta es Intercambiar mensajes entre dispositivos y servicios porque MQTT es un protocolo ligero de mensajería diseñado para facilitar la comunicación entre dispositivos conectados, especialmente en entornos IoT. Utiliza un modelo de publicación y suscripción en el que los dispositivos envían mensajes a un intermediario llamado broker, que los distribuye a los sistemas suscritos, permitiendo transmitir datos de sensores de forma eficiente y con un consumo reducido de recursos."
},

*/

];