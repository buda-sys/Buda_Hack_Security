# Google Dorks para Pentesting y Red Team

Los Google Dorks, también conocidos como "Google Hacking", son técnicas de búsqueda avanzadas que utilizan los operadores especiales de búsqueda de Google para obtener resultados muy precisos y específicos. En trabajos de pentesting y red team, se usan principalmente durante la fase de **reconocimiento (OSINT)** para mapear información pública sobre un objetivo: dominios, subdominios, tecnologías en uso, archivos expuestos, paneles de administración, credenciales filtradas, etc., todo sin tocar directamente la infraestructura del objetivo. Eso es lo que convierte al dorking en una técnica **pasiva** con una probabilidad muy baja de ser detectada.

El verdadero valor aquí está en encontrar **vectores de ataque olvidados o mal configurados** que quedaron expuestos por accidente: archivos de respaldo, paneles de login sin protección, documentos internos que de alguna forma fueron indexados, o mensajes de error que filtran detalles sobre el stack tecnológico. Cualquiera de estos puede convertirse en un punto de entrada para etapas posteriores de un ataque.

## 1. Operadores Básicos

|Operador|Qué hace|Ejemplo|
|---|---|---|
|`site:`|Limita la búsqueda a un dominio o subdominio específico|`site:example.com`|
|`filetype:` / `ext:`|Filtra resultados por extensión de archivo|`filetype:pdf`|
|`inurl:`|Busca un término dentro de la URL|`inurl:admin`|
|`intitle:`|Busca un término dentro del título de la página|`intitle:"index of"`|
|`intext:`|Busca un término dentro del contenido del cuerpo de la página|`intext:"password"`|
|`cache:`|Muestra la versión en caché de Google de una página (mayormente obsoleto — Google lo ha ido eliminando en los últimos años)|`cache:example.com`|
|`related:`|Muestra sitios "relacionados" con el dominio dado|`related:example.com`|
|`link:`|Se usaba para mostrar páginas que enlazan a un sitio; hoy está muy limitado y ya no funciona como antes|`link:example.com`|
|`"..."` (comillas)|Coincidencia de frase exacta|`"index of /"`|
|`-` (menos)|Excluye un término de los resultados|`site:example.com -inurl:blog`|
|`*` (asterisco)|Comodín, representa una o más palabras|`intitle:"index of" "*.sql"`|
|`..` (doble punto)|Rango numérico|`site:example.com "2020..2024"`|



## 2. Operadores Lógicos / de Combinación

|Operador|Qué hace|Ejemplo|
|---|---|---|
|`OR` / `\|`|Cualquiera de los términos|`filetype:sql (password \| passwd)`|
|`AND`|Ambos términos (Google lo aplica por defecto entre palabras, así que casi nunca hace falta escribirlo)|`site:example.com AND filetype:pdf`|
|`( )`|Agrupa términos, útil con OR|`(inurl:admin \| inurl:login)`|

## 3. Operadores Combinados / Avanzados (Aplicados a Trabajos de Pentest y Red Team)

Aquí es donde el dorking realmente demuestra su valor: combinando operadores para escenarios reales de reconocimiento.

**Encontrar paneles de login expuestos**

```
site:example.com (inurl:login | inurl:admin | inurl:panel)
```

Mapea posibles puntos de entrada administrativos dentro del dominio objetivo.

**Encontrar archivos sensibles expuestos**

```
site:example.com (filetype:pdf | filetype:doc | filetype:xls | filetype:sql | filetype:log)
```

Busca documentos, hojas de cálculo, respaldos o logs indexados dentro del dominio, que a menudo contienen información interna que nunca debió ser pública.

**Listados de directorios con contenido específico**

```
intitle:"index of" "backup" site:example.com
```

Combina `intitle` + una frase exacta + `site` para acotar la búsqueda a listados de directorios abiertos que contengan la palabra "backup", dentro del dominio objetivo.

**Mensajes de error que filtran el stack tecnológico**

```
site:example.com intext:"Warning: mysql_connect()"
```

Los errores de PHP/MySQL mal manejados (es decir, cuando nunca se configuró `error_reporting(0)`) a veces terminan indexados y exponen rutas del servidor, versiones de software, o la estructura de la base de datos.

**Archivos de configuración expuestos**

```
site:example.com (filetype:env | filetype:ini | filetype:conf | filetype:config)
```

Los archivos `.env`, `.ini` y `.conf` a veces terminan expuestos por una mala configuración del servidor (deberían estar bloqueados a nivel de `.htaccess` o equivalente), y pueden contener credenciales, claves de API, cadenas de conexión a bases de datos, y más.

**Documentos con metadatos / información de empleados (para OSINT enfocado en personas)**

```
site:example.com filetype:pdf "confidential"
```

Útil durante la fase de OSINT para desenterrar información interna filtrada en documentos públicos: nombres de empleados, estructura organizacional, etc., especialmente al revisar los metadatos del archivo después de descargarlo, usando una herramienta como `exiftool`.

**Subdominios y activos relacionados**

```
site:*.example.com -site:www.example.com
```

Excluye el subdominio principal `www` para enfocarse en otros subdominios indexados (dev, staging, api, admin, etc.); es extremadamente común encontrar entornos de desarrollo o pruebas olvidados y expuestos de esta forma.

**Dispositivos y paneles con títulos predecibles**

```
intitle:"Welcome to nginx" -site:nginx.org
intitle:"Apache2 Ubuntu Default Page"
```

Ayuda a encontrar servidores recién instalados o mal configurados que todavía muestran su página de bienvenida por defecto, señal de que la configuración no se terminó correctamente, o de que hay más superficie de ataque sin mapear.

> **Importante:** Estos dorks solo deben usarse dentro del **alcance autorizado** de un compromiso (un trabajo de pentest/red team con contrato firmado y autorización) o contra tus propios sistemas/información. Usar estas técnicas contra objetivos sin autorización constituye acceso no autorizado y es ilegal en la mayoría de las jurisdicciones.

## 4. Casos de Uso Típicos en Trabajos de Pentest / Red Team

### 4.1 Reconocimiento de Infraestructura (Mapeo de Superficie de Ataque)

Antes de tocar nada de forma activa, el dorking se usa para entender qué tiene ya expuesto el objetivo en el índice de Google.

```
site:example.com
site:*.example.com -site:www.example.com
site:example.com inurl:dev | inurl:staging | inurl:test | inurl:qa
```

Objetivo: encontrar subdominios y entornos de dev/staging olvidados; estos son puntos de entrada comunes porque suelen tener controles de seguridad más débiles que producción.

### 4.2 Fingerprinting de Tecnología (Pasivo)

```
site:example.com intext:"powered by"
site:example.com inurl:wp-content
site:example.com inurl:/administrator (Joomla)
```

Ayuda a identificar el CMS, framework, o stack tecnológico sin escanear activamente (nmap, whatweb, etc.), manteniendo bajo nuestro footprint durante la fase inicial.

### 4.3 Archivos Sensibles y Divulgación de Información

```
site:example.com filetype:xls "password"
site:example.com filetype:pdf "confidential" | "internal use only"
site:example.com filetype:log
```

Documentos internos, hojas de cálculo con credenciales, logs de aplicaciones; cualquier cosa indexada por error aquí es oro durante el reconocimiento.

### 4.4 Paneles de Administración y Puntos de Autenticación

```
site:example.com (inurl:login | inurl:admin | inurl:panel | inurl:portal)
intitle:"login" site:example.com
```

Mapea cada punto con un formulario de autenticación, que luego puede ser probado (con autorización) contra fuerza bruta, credenciales por defecto, etc.

### 4.5 Errores de Aplicación / Stack Traces

```
site:example.com intext:"Warning: mysql_connect()"
site:example.com intext:"Fatal error" intext:"on line"
```

Los stack traces mal manejados revelan rutas absolutas del servidor, versiones del lenguaje/framework, y a veces incluso fragmentos de consultas SQL.

### 4.6 OSINT de Personas / Ingeniería Social

```
site:linkedin.com "example.com" "IT" | "sysadmin" | "developer"
site:example.com filetype:pdf intext:"@example.com"
```

Se usa para reconstruir el organigrama, identificar empleados clave (IT, RRHH, finanzas) y sus correos: información directa para una campaña de phishing simulada dentro de un compromiso de red team.

### 4.7 Repositorios de Código Expuestos

```
site:github.com "example.com" "password" | "api_key" | "secret"
site:pastebin.com "example.com"
```

Verifica si credenciales, tokens o configuraciones de la empresa se filtraron en repositorios públicos, gists o pastebins; es muy común encontrar un archivo `.env` subido por accidente a un repositorio público.

## 5. La Google Hacking Database (GHDB) en Profundidad

### 5.1 Qué Es

La **GHDB (Google Hacking Database)** es una colección pública, mantenida por la comunidad, de Google Dorks, alojada dentro de **Exploit-DB** (`exploit-db.com/google-hacking-database`), la cual es mantenida por **Offensive Security**, el equipo detrás de Kali Linux y la certificación OSCP.

Fue creada por el investigador de seguridad **Johnny Long**, quien acuñó el término "googleDork" allá por 2002 y comenzó a organizarla en una base de datos formal en 2004. Su libro _Google Hacking for Penetration Testers_ se convirtió en el texto fundacional sobre el tema. Después de casi una década de crecimiento impulsado por la comunidad, Long entregó la GHDB a Offensive Security en **noviembre de 2010**, y desde entonces ha estado alojada como parte de Exploit-DB.

### 5.2 Cómo Está Organizada

Cada entrada de la GHDB incluye:

- **El dork** (la consulta exacta)
- **Categoría** a la que pertenece
- **Fecha** en que fue agregado/verificado
- **Autor** que lo envió

Las categorías principales en las que se clasifican los dorks:

|Categoría|Qué busca|
|---|---|
|**Footholds**|Puntos de entrada iniciales, web shells expuestas|
|**Files Containing Usernames**|Listas expuestas de nombres de usuario|
|**Sensitive Directories**|Directorios con contenido sensible indexado (`index of`, respaldos, etc.)|
|**Web Server Detection**|Páginas por defecto, versiones de servidor expuestas|
|**Vulnerable Files**|Archivos con nombres asociados a vulnerabilidades conocidas|
|**Vulnerable Servers**|Instalaciones expuestas de software con vulnerabilidades conocidas|
|**Error Messages**|Mensajes de error que filtran información del sistema|
|**Files Containing Juicy Info**|Información sensible en general (configuraciones, credenciales)|
|**Files Containing Passwords**|Archivos que contienen contraseñas o hashes|
|**Sensitive Online Shopping Info**|Información de pago/tarjetas expuesta en sitios de e-commerce|
|**Network or Vulnerability Data**|Salidas de escaneos expuestas, reportes de vulnerabilidades|
|**Pages Containing Login Portals**|Paneles de login descubiertos|
|**Various Online Devices**|Cámaras IP, impresoras, routers y otros dispositivos con interfaz web expuesta|
|**Advisories and Vulnerabilities**|Dorks asociados a CVEs específicos|

### 5.3 Cómo Usarla Realmente

1. Ve a `exploit-db.com/google-hacking-database`.
2. Filtra por categoría, o busca por palabra clave/tecnología (por ejemplo, "wordpress," "cisco," "sql").
3. Toma el dork y agrega `site:` para tu objetivo, acotándolo al alcance del compromiso:

```
site:example.com [dork from GHDB]
```

**Ejemplo real al estilo GHDB** (categoría: _Files Containing Passwords_):

```
filetype:env "DB_PASSWORD" -github.com
```

Busca archivos `.env` indexados que contengan la típica variable de credenciales de base de datos; se excluye GitHub porque genera muchísimos falsos positivos provenientes de repositorios de código, en lugar de sitios de producción con el archivo realmente expuesto en vivo.

**Ejemplo real** (categoría: _Various Online Devices_):

```
intitle:"webcamXP 5"
intitle:"Live View / - AXIS"
```

Dorks clásicos para encontrar cámaras IP con una interfaz web de administración expuesta y sin autenticación.

<img src="/budahacksecurity/uploads/md_images/dorks/Dorks.png" style="max-width:100%; border-radius:8px;">


### 5.4 Limitaciones Importantes

- Muchos dorks de la GHDB son **antiguos** y ya no devuelven resultados, ya que el índice de Google cambia constantemente y las empresas eventualmente corrigen estas exposiciones.
- No todo lo listado en la GHDB sigue siendo explotable; hay que **verificar** cada resultado, nunca asumir.
- Google también limita las consultas agresivas (rate limiting, CAPTCHAs) si se ejecutan muchas búsquedas automatizadas seguidas.

### 5.5 Automatización

Existen herramientas que automatizan las consultas de dorks, algunas de las cuales extraen directamente de la GHDB:

- **Pagodo**
- **dorks-eye**
- **Varios scripts scraper de GHDB** (varios en GitHub)
