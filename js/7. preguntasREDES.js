const preguntasREDES = [
  {
    enunciado: "¿Cuál es la función principal del servicio DNS?",
    opciones: ["Asignar automáticamente direcciones IP a los equipos", "Transferir archivos entre servidores", "Traducir nombres de dominio a direcciones IP y resolver otros registros DNS", "Cifrar las comunicaciones entre clientes y servidores"],
    correcta: 2,
    explicacion: "La correcta es Traducir nombres de dominio a direcciones IP y resolver otros registros DNS porque DNS permite localizar equipos y servicios por su nombre y consultar registros asociados, evitando que haya que memorizar direcciones IP."
},
{
    enunciado: "¿Qué puerto utiliza habitualmente DNS?",
    opciones: ["443", "53", "67", "80"],
    correcta: 1,
    explicacion: "La correcta es 53 porque DNS utiliza habitualmente el puerto 53 tanto con UDP como con TCP; los puertos 80 y 443 corresponden normalmente a servicios web."
},
{
    enunciado: "¿Qué protocolo de transporte utiliza habitualmente DNS para consultas convencionales?",
    opciones: ["UDP", "FTP", "SSH", "ICMP"],
    correcta: 0,
    explicacion: "La correcta es UDP porque UDP permite realizar muchas consultas DNS convencionales con poca sobrecarga, aunque DNS también puede funcionar sobre TCP."
},
{
    enunciado: "¿En qué situación puede utilizarse TCP en DNS?",
    opciones: ["Únicamente cuando se utiliza IPv6", "En transferencias de zona y determinadas respuestas de gran tamaño", "Solo cuando el servidor DNS está instalado en Windows", "Exclusivamente para consultas inversas"],
    correcta: 1,
    explicacion: "La correcta es En transferencias de zona y determinadas respuestas de gran tamaño porque TCP se emplea, entre otros casos, para transferencias de zona y respuestas DNS que requieren este transporte por su tamaño o características."
},
{
    enunciado: "¿Qué caracteriza a un servidor DNS autoritativo?",
    opciones: ["Consulta obligatoriamente todos los servidores raíz", "Almacena exclusivamente respuestas temporales", "Asigna direcciones IP mediante DHCP", "Dispone de información autoritativa sobre una o varias zonas DNS"],
    correcta: 3,
    explicacion: "La correcta es Dispone de información autoritativa sobre una o varias zonas DNS porque un servidor autoritativo conserva los datos oficiales de las zonas DNS que administra y responde basándose en esa información."
},
{
    enunciado: "¿Cuál es la función de un servidor DNS recursivo?",
    opciones: ["Configurar direcciones IP estáticas", "Resolver consultas en nombre del cliente, realizando las consultas necesarias", "Sustituir al servidor DHCP", "Crear automáticamente registros MX"],
    correcta: 1,
    explicacion: "La correcta es Resolver consultas en nombre del cliente, realizando las consultas necesarias porque un resolvedor recursivo busca la respuesta por el cliente, consultando otros servidores cuando no dispone de ella en caché."
},
{
    enunciado: "¿Qué representa el TTL de un registro DNS?",
    opciones: ["La dirección IP del servidor primario", "El número máximo de consultas permitidas", "El tiempo durante el cual puede mantenerse una respuesta en caché", "El número de servidores secundarios"],
    correcta: 2,
    explicacion: "La correcta es El tiempo durante el cual puede mantenerse una respuesta en caché porque TTL significa Time To Live y señala durante cuánto tiempo un resolvedor puede conservar un registro DNS en su caché antes de renovarlo."
},
{
    enunciado: "¿Qué registro DNS permite asociar un nombre de dominio con una dirección IPv4?",
    opciones: ["PTR", "AAAA", "A", "MX"],
    correcta: 2,
    explicacion: "La correcta es A porque el registro A relaciona un nombre con una dirección IPv4; AAAA se utiliza para direcciones IPv6."
},
{
    enunciado: "¿Qué registro DNS se utiliza para asociar un dominio con una dirección IPv6?",
    opciones: ["CNAME", "AAAA", "NS", "SOA"],
    correcta: 1,
    explicacion: "La correcta es AAAA porque el registro AAAA asocia un nombre de dominio a una dirección IPv6, mientras que A corresponde a IPv4."
},
{
    enunciado: "¿Qué registro se utiliza habitualmente para realizar una resolución DNS inversa?",
    opciones: ["PTR", "TXT", "MX", "SRV"],
    correcta: 0,
    explicacion: "La correcta es PTR porque el registro PTR vincula una dirección IP con un nombre de dominio y se utiliza para la resolución inversa."
},
{
    enunciado: "¿Qué registro DNS identifica los servidores responsables de recibir correo electrónico de un dominio?",
    opciones: ["PTR", "CNAME", "MX", "SOA"],
    correcta: 2,
    explicacion: "La correcta es MX porque el registro MX identifica los servidores que reciben correo para un dominio, normalmente indicando también una prioridad."
},
{
    enunciado: "¿Qué registro DNS permite definir un alias hacia otro nombre de dominio?",
    opciones: ["NS", "A", "CNAME", "AAAA"],
    correcta: 2,
    explicacion: "La correcta es CNAME porque CNAME crea un alias que apunta a otro nombre DNS; no almacena directamente una dirección IP."
},
{
    enunciado: "¿Qué información contiene principalmente un registro SOA?",
    opciones: ["Los puertos abiertos del servidor", "La dirección MAC de cada cliente", "Las contraseñas de los usuarios DNS", "El servidor DNS principal de la zona y parámetros administrativos como el número de serie"],
    correcta: 3,
    explicacion: "La correcta es El servidor DNS principal de la zona y parámetros administrativos como el número de serie porque SOA contiene información administrativa de una zona, como el servidor principal, el número de serie y parámetros de actualización."
},
{
    enunciado: "¿Qué función cumple la directiva $ORIGIN en un fichero de zona?",
    opciones: ["Definir el origen utilizado para completar nombres relativos de la zona", "Establecer la dirección del servidor DHCP", "Eliminar registros antiguos", "Reiniciar el servicio DNS"],
    correcta: 0,
    explicacion: "La correcta es Definir el origen utilizado para completar nombres relativos de la zona porque la directiva $ORIGIN establece el dominio de referencia con el que se completan los nombres relativos escritos en un fichero de zona."
},
{
    enunciado: "¿Qué comando permite instalar BIND9 en Debian mediante APT?",
    opciones: ["sudo apt install bind9", "sudo bind9 --install", "sudo apt install dns-server", "sudo systemctl install bind9"],
    correcta: 0,
    explicacion: "La correcta es sudo apt install bind9 porque APT es el gestor de paquetes utilizado en Debian, y con apt install bind9 se instala el servidor DNS BIND9."
},
{
    enunciado: "¿En qué fichero de BIND9 se suelen declarar las zonas DNS administradas localmente en Debian?",
    opciones: ["/etc/bind/named.conf.options", "/etc/bind/named.conf.local", "/etc/hosts", "/etc/resolv.conf"],
    correcta: 1,
    explicacion: "La correcta es /etc/bind/named.conf.local porque en las configuraciones habituales de Debian, named.conf.local contiene las declaraciones de las zonas DNS administradas localmente."
},
{
    enunciado: "¿Qué comando permite comprobar la sintaxis de la configuración general de BIND9?",
    opciones: ["named-checkconf", "dig -x", "rndc flush", "nslookup"],
    correcta: 0,
    explicacion: "La correcta es named-checkconf porque named-checkconf analiza la sintaxis de los ficheros de configuración de BIND9 sin necesidad de reiniciar el servicio."
},
{
    enunciado: "¿Qué comando permite verificar la estructura y validez de un fichero de zona DNS?",
    opciones: ["ipconfig /flushdns", "systemctl restart bind9", "host -a", "named-checkzone"],
    correcta: 3,
    explicacion: "La correcta es named-checkzone porque named-checkzone comprueba la estructura y los registros de una zona DNS para detectar errores antes de ponerla en servicio."
},
{
    enunciado: "¿Qué comando permite consultar el registro MX de un dominio utilizando dig?",
    opciones: ["dig dominio.local MX", "dig dominio.local A", "dig dominio.local SOA", "dig dominio.local PTR"],
    correcta: 0,
    explicacion: "La correcta es dig dominio.local MX porque el comando dig permite indicar el tipo de registro solicitado; MX consulta los servidores de correo del dominio."
},
{
    enunciado: "¿Qué comando permite realizar una consulta DNS inversa sobre la dirección 192.168.1.10?",
    opciones: ["dig -x 192.168.1.10", "dig -r 192.168.1.10", "dig -a 192.168.1.10", "dig -i 192.168.1.10"],
    correcta: 0,
    explicacion: "La correcta es dig -x 192.168.1.10 porque la opción -x de dig realiza una búsqueda inversa a partir de una IP y consulta el registro PTR correspondiente."
},
{
    enunciado: "¿Cuál es la función principal del protocolo DHCP?",
    opciones: ["Cifrar las conexiones HTTP", "Configurar automáticamente parámetros de red como IP, máscara, puerta de enlace y DNS", "Traducir nombres de dominio a direcciones IP", "Transferir archivos entre equipos"],
    correcta: 1,
    explicacion: "La correcta es Configurar automáticamente parámetros de red como IP, máscara, puerta de enlace y DNS porque DHCP entrega automáticamente a los clientes parámetros de red, como IP, máscara, puerta de enlace y servidores DNS."
},
{
    enunciado: "¿Qué puertos UDP utiliza DHCPv4 para servidor y cliente, respectivamente?",
    opciones: ["20 y 21", "53 y 54", "80 y 443", "67 y 68"],
    correcta: 3,
    explicacion: "La correcta es 67 y 68 porque DHCPv4 usa el puerto UDP 67 en el servidor y el 68 en el cliente para intercambiar mensajes de configuración."
},
{
    enunciado: "¿Cuál es el orden correcto del proceso DORA?",
    opciones: ["Offer, Discover, Request, Acknowledge", "Discover, Request, Offer, Acknowledge", "Request, Discover, Offer, Acknowledge", "Discover, Offer, Request, Acknowledge"],
    correcta: 3,
    explicacion: "La correcta es Discover, Offer, Request, Acknowledge porque DORA describe las cuatro fases de asignación: Discover, Offer, Request y Acknowledge, desde el descubrimiento hasta la confirmación."
},
{
    enunciado: "¿Qué mensaje DHCP envía inicialmente un cliente para localizar servidores disponibles?",
    opciones: ["DHCPACK", "DHCPREQUEST", "DHCPOFFER", "DHCPDISCOVER"],
    correcta: 3,
    explicacion: "La correcta es DHCPDISCOVER porque el cliente envía DHCPDISCOVER para localizar servidores DHCP disponibles antes de recibir una oferta de configuración."
},
{
    enunciado: "¿Qué mensaje DHCP utiliza un servidor para ofrecer una dirección IP disponible?",
    opciones: ["DHCPDISCOVER", "DHCPOFFER", "DHCPACK", "DHCPREQUEST"],
    correcta: 1,
    explicacion: "La correcta es DHCPOFFER porque el servidor responde con DHCPOFFER para proponer al cliente una dirección IP y otros parámetros de red disponibles."
},
{
    enunciado: "¿Qué representa el tiempo de concesión o lease en DHCP?",
    opciones: ["El periodo durante el cual un cliente puede utilizar la dirección IP asignada", "El intervalo de actualización de las tablas ARP", "La duración máxima de una consulta DNS", "El tiempo necesario para arrancar el servidor"],
    correcta: 0,
    explicacion: "La correcta es El periodo durante el cual un cliente puede utilizar la dirección IP asignada porque el lease es el periodo de validez de una dirección IP concedida, tras el cual el cliente debe renovarla o dejar de utilizarla."
},
{
    enunciado: "¿Qué comando Cisco permite excluir direcciones IP del conjunto de asignaciones DHCP?",
    opciones: ["dhcp deny-address", "ip dhcp excluded-address", "no ip address", "ip dhcp remove-address"],
    correcta: 1,
    explicacion: "La correcta es ip dhcp excluded-address porque ip dhcp excluded-address reserva determinadas IP para que el servidor DHCP de Cisco no las asigne dinámicamente."
},
{
    enunciado: "¿Qué comando permite crear un pool DHCP en un router Cisco?",
    opciones: ["network pool LAN", "dhcp create pool LAN", "ip dhcp pool LAN", "service dhcp pool LAN"],
    correcta: 2,
    explicacion: "La correcta es ip dhcp pool LAN porque ip dhcp pool LAN crea un conjunto de configuración DHCP llamado LAN en un router Cisco."
},
{
    enunciado: "¿Qué comando configura la puerta de enlace que recibirán los clientes de un pool DHCP Cisco?",
    opciones: ["ip route default 192.168.1.1", "default-router 192.168.1.1", "gateway-ip 192.168.1.1", "router-address 192.168.1.1"],
    correcta: 1,
    explicacion: "La correcta es default-router 192.168.1.1 porque dentro de un pool DHCP de Cisco, default-router define la puerta de enlace predeterminada que recibirán los clientes."
},
{
    enunciado: "Un cliente necesita obtener una dirección IP desde un servidor DHCP situado en otra subred. ¿Qué configuración debe utilizarse en la interfaz Cisco que recibe sus solicitudes?",
    opciones: ["default-router", "ip dhcp pool", "ip helper-address", "dns-server"],
    correcta: 2,
    explicacion: "La correcta es ip helper-address porque ip helper-address configura el reenvío de solicitudes DHCP hacia un servidor ubicado en otra subred, actuando como relay."
},
{
    enunciado: "¿Qué caracteriza principalmente al protocolo FTP tradicional?",
    opciones: ["Solo funciona entre sistemas Linux", "Utiliza exclusivamente UDP", "Permite transferir archivos mediante TCP, pero no proporciona cifrado por sí mismo", "Cifra automáticamente todos los datos"],
    correcta: 2,
    explicacion: "La correcta es Permite transferir archivos mediante TCP, pero no proporciona cifrado por sí mismo porque FTP tradicional transfiere archivos utilizando TCP, pero no cifra por defecto ni las credenciales ni el contenido transmitido."
},
{
    enunciado: "¿Qué puerto TCP utiliza FTP habitualmente para el canal de control?",
    opciones: ["22", "20", "445", "21"],
    correcta: 3,
    explicacion: "La correcta es 21 porque el canal de control de FTP utiliza normalmente TCP 21; el canal de datos se establece por separado."
},
{
    enunciado: "¿Qué servicio se utiliza habitualmente para implementar un servidor FTP en Debian?",
    opciones: ["isc-dhcp-server", "bind9", "samba", "vsftpd"],
    correcta: 3,
    explicacion: "La correcta es vsftpd porque vsftpd es un servidor FTP disponible en distribuciones GNU/Linux como Debian; BIND9 se dedica a DNS y Samba a SMB."
},
{
    enunciado: "¿Qué función cumple el mecanismo chroot en un servidor FTP?",
    opciones: ["Permitir conexiones sin autenticación", "Restringir la vista del sistema de archivos del usuario a un directorio determinado", "Configurar automáticamente el DNS", "Cifrar las contraseñas de todos los usuarios"],
    correcta: 1,
    explicacion: "La correcta es Restringir la vista del sistema de archivos del usuario a un directorio determinado porque chroot limita el entorno visible del usuario a un directorio definido para restringir su navegación por el sistema de archivos."
},
{
    enunciado: "¿Qué es WebDAV?",
    opciones: ["Un protocolo exclusivo para transferir correo electrónico", "Un protocolo de resolución de nombres", "Una extensión de HTTP que permite gestionar y modificar recursos remotos", "Un sistema de asignación dinámica de direcciones IP"],
    correcta: 2,
    explicacion: "La correcta es Una extensión de HTTP que permite gestionar y modificar recursos remotos porque WebDAV amplía HTTP para crear, modificar y administrar archivos o recursos alojados en un servidor remoto."
},
{
    enunciado: "¿Qué protocolo utiliza Samba para compartir archivos entre equipos Windows y Linux?",
    opciones: ["DHCP", "FTP", "DNS", "SMB"],
    correcta: 3,
    explicacion: "La correcta es SMB porque Samba implementa SMB para compartir archivos e impresoras entre equipos Windows y sistemas Linux o Unix."
},
{
    enunciado: "¿Qué puerto TCP utiliza principalmente SMB moderno para compartir archivos?",
    opciones: ["445", "80", "139", "21"],
    correcta: 0,
    explicacion: "La correcta es 445 porque SMB moderno funciona principalmente sobre TCP 445 para ofrecer recursos compartidos sin depender de NetBIOS."
},
{
    enunciado: "¿Qué protocolo se utiliza habitualmente para compartir sistemas de archivos entre equipos Unix/Linux?",
    opciones: ["NFS", "POP3", "DHCP", "SMTP"],
    correcta: 0,
    explicacion: "La correcta es NFS porque NFS permite montar y compartir directorios a través de la red, especialmente entre equipos Unix y Linux."
},
{
    enunciado: "¿Qué significa NAS?",
    opciones: ["Network Authentication Service", "Network Attached Storage", "Network Address System", "Network Application Security"],
    correcta: 1,
    explicacion: "La correcta es Network Attached Storage porque NAS significa Network Attached Storage: un almacenamiento conectado a la red que ofrece archivos a otros equipos."
},
{
    enunciado: "¿Cuál de los siguientes sistemas está orientado a gestionar almacenamiento NAS?",
    opciones: ["Git", "Apache HTTP Server", "OpenMediaVault", "BIND9"],
    correcta: 2,
    explicacion: "La correcta es OpenMediaVault porque OpenMediaVault es una plataforma para gestionar un servidor NAS y sus recursos de almacenamiento y compartición de archivos."
},
{
    enunciado: "¿Cuál es la función principal de Git?",
    opciones: ["Compartir archivos mediante SMB", "Administrar direcciones IP dinámicas", "Gestionar versiones y registrar cambios en los archivos de un proyecto", "Configurar servidores DNS"],
    correcta: 2,
    explicacion: "La correcta es Gestionar versiones y registrar cambios en los archivos de un proyecto porque Git es un sistema de control de versiones que registra cambios y facilita recuperar versiones anteriores y trabajar en equipo."
},
{
    enunciado: "¿Qué comando inicializa un repositorio Git en un directorio?",
    opciones: ["git repository", "git create", "git start", "git init"],
    correcta: 3,
    explicacion: "La correcta es git init porque git init crea la estructura de un repositorio Git en el directorio actual para empezar a controlar sus versiones."
},
{
    enunciado: "¿Qué comando muestra el estado actual de los archivos de un repositorio Git?",
    opciones: ["git push", "git log", "git status", "git branch"],
    correcta: 2,
    explicacion: "La correcta es git status porque git status informa de cambios pendientes, archivos preparados y archivos todavía no seguidos por el repositorio."
},
{
    enunciado: "¿Qué función cumple git add?",
    opciones: ["Eliminar el historial del repositorio", "Crear automáticamente una rama", "Publicar cambios directamente en GitHub", "Incorporar cambios al área de preparación o staging area"],
    correcta: 3,
    explicacion: "La correcta es Incorporar cambios al área de preparación o staging area porque git add lleva modificaciones al área de preparación o staging area para incluirlas en el próximo commit."
},
{
    enunciado: "¿Qué comando permite crear un commit con un mensaje sin abrir el editor?",
    opciones: ["git save \"Mensaje\"", "git commit -m \"Mensaje\"", "git add -m \"Mensaje\"", "git push -m \"Mensaje\""],
    correcta: 1,
    explicacion: "La correcta es git commit -m \"Mensaje\" porque git commit -m permite registrar los cambios preparados indicando el mensaje directamente en la línea de comandos."
},
{
    enunciado: "¿Qué comando permite consultar el historial de commits de un repositorio?",
    opciones: ["git status", "git clone", "git init", "git log"],
    correcta: 3,
    explicacion: "La correcta es git log porque git log muestra los commits anteriores, con información como identificador, autor, fecha y mensaje."
},
{
    enunciado: "¿Qué comando permite crear una nueva rama llamada desarrollo?",
    opciones: ["git push desarrollo", "git merge desarrollo", "git branch desarrollo", "git checkout desarrollo"],
    correcta: 2,
    explicacion: "La correcta es git branch desarrollo porque git branch desarrollo crea la rama desarrollo, pero no cambia automáticamente a ella."
},
{
    enunciado: "¿Qué comando integra los cambios de una rama llamada desarrollo en la rama actual?",
    opciones: ["git init desarrollo", "git stash desarrollo", "git merge desarrollo", "git clone desarrollo"],
    correcta: 2,
    explicacion: "La correcta es git merge desarrollo porque git merge desarrollo integra en la rama actual los cambios de desarrollo, pudiendo requerir resolver conflictos."
},
{
    enunciado: "¿Qué diferencia existe entre git fetch y git pull en su comportamiento habitual?",
    opciones: ["fetch descarga referencias y objetos remotos sin integrarlos automáticamente; pull descarga e integra los cambios", "fetch elimina ramas y pull crea repositorios", "Ambos eliminan automáticamente los commits locales", "pull únicamente muestra el estado del repositorio"],
    correcta: 0,
    explicacion: "La correcta es fetch descarga referencias y objetos remotos sin integrarlos automáticamente; pull descarga e integra los cambios porque git fetch obtiene referencias y objetos del remoto sin integrar automáticamente los cambios; git pull descarga y después los integra."
},
{
    enunciado: "¿Para qué sirve git stash?",
    opciones: ["Cambiar la identidad del usuario", "Crear una copia remota en GitHub", "Eliminar definitivamente el repositorio", "Guardar temporalmente cambios sin necesidad de crear un commit"],
    correcta: 3,
    explicacion: "La correcta es Guardar temporalmente cambios sin necesidad de crear un commit porque git stash guarda temporalmente modificaciones pendientes para limpiar el directorio de trabajo y recuperarlas después."
},
{
    enunciado: "¿Qué modelo de comunicación utiliza HTTP?",
    opciones: ["Petición-respuesta entre cliente y servidor", "Transferencia de archivos mediante SMB", "Comunicación exclusivamente entre servidores DNS", "Asignación dinámica de direcciones IP"],
    correcta: 0,
    explicacion: "La correcta es Petición-respuesta entre cliente y servidor porque HTTP funciona mediante solicitudes del cliente y respuestas del servidor, por ejemplo cuando un navegador pide una página web."
},
{
    enunciado: "¿Qué código HTTP indica que una petición se ha procesado correctamente?",
    opciones: ["403", "404", "500", "200"],
    correcta: 3,
    explicacion: "La correcta es 200 porque el estado HTTP 200 OK indica que la petición se ha gestionado correctamente; 404 indica recurso no encontrado."
},
{
    enunciado: "¿Qué significa el código HTTP 403?",
    opciones: ["El servidor no encuentra el recurso solicitado", "El recurso se ha trasladado permanentemente", "El servidor ha procesado correctamente la petición", "El servidor comprende la petición, pero rechaza autorizar el acceso"],
    correcta: 3,
    explicacion: "La correcta es El servidor comprende la petición, pero rechaza autorizar el acceso porque el código 403 Forbidden señala que el servidor entiende la solicitud, pero rechaza autorizar el acceso al recurso."
},
{
    enunciado: "¿Qué método HTTP se utiliza normalmente para obtener un recurso sin solicitar su modificación?",
    opciones: ["PATCH", "GET", "DELETE", "POST"],
    correcta: 1,
    explicacion: "La correcta es GET porque GET solicita una representación del recurso y no está pensado para pedir su modificación."
},
{
    enunciado: "¿Qué método HTTP está diseñado para modificar parcialmente un recurso?",
    opciones: ["PATCH", "GET", "HEAD", "OPTIONS"],
    correcta: 0,
    explicacion: "La correcta es PATCH porque PATCH expresa una actualización parcial de un recurso, a diferencia de GET, que se utiliza para consultarlo."
},
{
    enunciado: "¿Qué diferencia fundamental existe entre HTTP y HTTPS?",
    opciones: ["HTTPS protege la comunicación mediante TLS", "HTTPS no permite enviar formularios", "HTTP utiliza obligatoriamente UDP", "HTTP utiliza siempre el puerto 443"],
    correcta: 0,
    explicacion: "La correcta es HTTPS protege la comunicación mediante TLS porque HTTPS protege el intercambio HTTP mediante TLS, aportando cifrado e integridad y permitiendo autenticar al servidor."
},
{
    enunciado: "¿Qué tipo MIME corresponde a una respuesta que contiene datos JSON?",
    opciones: ["text/html", "image/png", "application/json", "application/pdf"],
    correcta: 2,
    explicacion: "La correcta es application/json porque el tipo MIME application/json identifica datos enviados en formato JSON en una respuesta HTTP."
},
{
    enunciado: "¿Para qué se utilizan habitualmente las cookies HTTP?",
    opciones: ["Almacenar información en el navegador, como identificadores de sesión o preferencias", "Asignar direcciones IP a los clientes", "Sustituir las consultas DNS", "Crear automáticamente certificados TLS"],
    correcta: 0,
    explicacion: "La correcta es Almacenar información en el navegador, como identificadores de sesión o preferencias porque las cookies permiten guardar pequeños valores en el navegador, como identificadores de sesión y preferencias de usuario."
},
{
    enunciado: "¿Qué permite configurar un Virtual Host en Apache?",
    opciones: ["Ejecutar exclusivamente una página web por máquina", "Alojar varios sitios web diferenciados en un mismo servidor", "Convertir HTTP en FTP", "Crear servidores DHCP automáticamente"],
    correcta: 1,
    explicacion: "La correcta es Alojar varios sitios web diferenciados en un mismo servidor porque los Virtual Hosts permiten configurar varios sitios web diferenciados en un mismo servidor Apache, normalmente según el nombre de dominio."
},
{
    enunciado: "¿Qué tecnologías forman la pila LAMP?",
    opciones: ["Linux, Azure, MongoDB y Python", "Linux, Apache, MySQL y PHP", "Linux, Apache, Microsoft SQL Server y Perl exclusivamente", "Linux, Angular, MariaDB y PostgreSQL"],
    correcta: 1,
    explicacion: "La correcta es Linux, Apache, MySQL y PHP porque LAMP es la pila formada por Linux, Apache, MySQL y PHP, utilizada habitualmente para alojar aplicaciones web dinámicas."
},

];