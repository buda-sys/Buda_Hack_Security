### Introducción

**¿Qué es la Informática Forense?**

La informática forense, también conocida como forense cibernético o forense computacional, es una rama de la ciberseguridad basada en la **recolección, análisis y preservación de evidencia digital** proveniente de incidentes cibernéticos y brechas de seguridad.

Esta disciplina aplica técnicas forenses especializadas a dispositivos como teléfonos móviles, servidores, computadoras, redes y medios de almacenamiento, con el objetivo de **descubrir, documentar y presentar la verdad oculta** detrás de un incidente digital.

La ciencia forense digital se aplica en dos tipos de investigaciones:

- **Investigaciones del Sector Público** → Realizadas por agencias gubernamentales y fuerzas del orden. Se centran en la investigación de delitos penales o procesos civiles, donde la evidencia digital puede presentarse ante un tribunal.
- **Investigaciones del Sector Privado** → Realizadas por organizaciones o empresas privadas sobre sus propios dispositivos e infraestructura. Un ejemplo común es cuando una empresa víctima de un ciberataque investiga internamente para determinar el origen, alcance y responsables del incidente.


**Conceptos Clave**

- **Evidencia Electrónica** → Cualquier información almacenada o transmitida en formato digital que pueda ser relevante para una investigación. Incluye archivos, correos electrónicos, registros del sistema, bases de datos, logs de red, entre otros.
- **Preservación de la Evidencia** → Se siguen procedimientos estrictos para mantener la **integridad y autenticidad** de la evidencia digital, garantizando que no sea alterada desde el momento de su recolección. Esto incluye el uso de técnicas como el **hashing** (MD5, SHA-256) para verificar que los datos no han sido modificados.
- **Proceso Forense** → El análisis forense sigue un conjunto de etapas estructuradas:
    1. **Identificación** — Reconocer qué dispositivos o datos son relevantes para la investigación
    2. **Recolección** — Adquirir la evidencia de forma segura y documentada
    3. **Examen** — Extraer y filtrar la información relevante de la evidencia
    4. **Análisis** — Interpretar los datos para reconstruir los hechos del incidente
    5. **Presentación** — Comunicar los hallazgos con claridad, ya sea en un informe o ante un tribunal


### **Historia de la Informática Forense**

La informática forense nació en la **década de 1980**, impulsada por la llegada de las primeras computadoras personales al mercado. Con su creciente adopción, también comenzaron a surgir los primeros delitos informáticos, generando la necesidad de investigarlos de manera estructurada.

Durante la **década de 1990**, con la expansión de internet, los delitos digitales aumentaron significativamente. Agencias gubernamentales como el **FBI** comenzaron a desarrollar unidades especializadas en delitos informáticos y se crearon las primeras herramientas forenses para analizar discos duros y recuperar evidencia digital.

En la **década de 2000**, la informática forense se estableció como una disciplina formal. Se establecieron **estándares y marcos de trabajo** como el modelo del **NIST** y surgieron certificaciones profesionales como **EnCE** y **CHFI**, reconocidas mundialmente.

Con la llegada de los **smartphones, la nube y las redes sociales** en la década de 2010, la informática forense tuvo que evolucionar para adaptarse a nuevos entornos y fuentes de evidencia, dando origen a ramas especializadas como el forense móvil, el forense en la nube y el forense de redes.

Hoy en día, la informática forense es una **pieza fundamental de la ciberseguridad**, utilizada por gobiernos, fuerzas del orden y empresas privadas para investigar incidentes, proteger datos y buscar justicia en el mundo digital.

---

### Principios Fundamentales de la Informática Forense

**Principio de Locard**

El **Principio de Locard** establece que todo contacto deja un rastro. En el mundo digital esto significa que toda acción realizada en un sistema deja evidencia — archivos creados, logs generados, conexiones registradas. El atacante siempre deja huellas digitales incluso si intenta ocultarlas.


**Cadena de Custodia**

La **cadena de custodia** es el registro cronológico y documentado de todo lo que sucede con la evidencia digital desde el momento de su recolección hasta su presentación. Garantiza que la evidencia no fue alterada, manipulada o contaminada en ningún punto del proceso.

Debe documentar:

| Campo | Descripción |
|---|---|
| **Quién** | Persona que recolectó o manejó la evidencia |
| **Qué** | Descripción del elemento de evidencia |
| **Cuándo** | Fecha y hora exactas |
| **Dónde** | Ubicación donde fue recolectada |
| **Cómo** | Método y herramienta utilizados |

**Integridad de la Evidencia**

La integridad garantiza que la evidencia digital no ha sido modificada desde su recolección. Se verifica mediante **funciones hash** como MD5 o SHA-256 — si el hash original coincide con el hash de la copia, la evidencia está intacta y es admisible.

---

### Marco Legal de la Informática Forense

La informática forense opera dentro de un marco legal que regula cómo se recolecta, maneja y presenta la evidencia digital tanto a nivel nacional como internacional.


**Marcos Internacionales**

| Instrumento | Año | Descripción |
|---|---|---|
| **Convenio de Budapest** | 2001 | Primer tratado internacional sobre ciberdelincuencia, armoniza las leyes nacionales y mejora la cooperación internacional en investigaciones digitales |
| **Protocolo Adicional al Convenio de Budapest** | 2022 | Mejora la cooperación internacional y el acceso a la evidencia electrónica entre países |
| **Convención de Palermo (UNTOC)** | 2000 | Regula la delincuencia organizada transnacional, aplicable cuando el ciberdelito involucra organizaciones criminales |
| **GDPR (Unión Europea)** | 2018 | Regula la protección de datos personales, impacta la forma en que se maneja la evidencia digital en Europa |

---

**Principios Legales Clave en la Informática Forense**

| Principio | Descripción |
|---|---|
| **Admisibilidad** | La evidencia debe recolectarse siguiendo los procedimientos legales para ser válida ante un tribunal |
| **Cadena de Custodia** | Toda evidencia debe documentarse desde la recolección hasta la presentación |
| **Proporcionalidad** | La investigación debe ser proporcional al delito investigado |
| **Privacidad** | Los derechos de privacidad deben respetarse durante la investigación |

---

### Herramientas de Adquisición de Evidencia

La adquisición de evidencia es una fase crítica de la ciencia forense digital, ya que implica la recolección de artefactos digitales y datos de diversas fuentes para preservar la posible evidencia para su análisis. Este proceso requiere herramientas y técnicas especializadas para garantizar la **integridad, autenticidad y admisibilidad** de la evidencia recolectada.

**Técnicas de Adquisición**

- **Imagen Forense (Bit a Bit)** → Se realiza una copia exacta del dispositivo o medio de almacenamiento, sector por sector, sin alterar el original. Es la técnica más utilizada en la informática forense.
- **Adquisición en Vivo** → Se recolecta evidencia de un sistema que está **encendido y en funcionamiento**, capturando datos volátiles como memoria RAM, conexiones de red activas y procesos en ejecución que se perderían al apagar el equipo.
- **Adquisición Lógica** → Extrae únicamente los archivos y datos del sistema de archivos, sin copiar sectores vacíos ni datos eliminados. Es más rápida pero menos completa que la imagen bit a bit.
- **Adquisición Física** → Copia completa del dispositivo a nivel físico, incluyendo espacios no asignados, archivos eliminados y particiones ocultas.
- **Hashing para Verificación** → Después de cada adquisición se genera un hash **(MD5 o SHA-256)** del original y de la copia para verificar que ambos son idénticos y que la evidencia no ha sido alterada.

**Herramientas de Adquisición de Evidencia**

**Imagen Forense (Bit a Bit)**

| Herramienta | Sistema | Descripción |
| --- | --- | --- |
| **FTK Imager** | Windows | Crea imágenes forenses de disco y genera hashes automáticamente |
| **Guymager** | Linux | Interfaz gráfica para adquisición forense, rápida y multiformato |
| **dd / dcfldd** | Linux | Clonación bit a bit mediante línea de comandos; dcfldd incluye hashing en tiempo real |

---

**Adquisición en Vivo**

| Herramienta | Sistema | Descripción |
|---|---|---|
| **WinPmem** | Windows | Captura de memoria RAM en sistemas activos |
| **DumpIt** | Windows | Volcado rápido de memoria RAM con un solo clic |
| **LiME** | Linux | Módulo del kernel para extracción de memoria RAM en vivo |

---

**Adquisición Lógica y Física (Móvil)**

| Herramienta | Sistema | Descripción |
|---|---|---|
| **Magnet ACQUIRE** | Win/Mac | Adquisición de dispositivos móviles iOS y Android, y discos externos |
| **Cellebrite UFED** | Win | Estándar de la industria para extracción forense de dispositivos móviles |
| **ADB (Android Debug Bridge)** | Win/Linux/Mac | Extracción lógica de datos en dispositivos Android |

---

**Verificación de Integridad (Hashing)**

| Herramienta | Sistema | Descripción |
|---|---|---|
| **HashCalc** | Windows | Calcula hashes MD5, SHA-1, SHA-256 de archivos y discos |
| **md5sum / sha256sum** | Linux | Comandos nativos para verificar la integridad de imágenes forenses |
| **FTK Imager** | Windows | Genera y verifica hashes automáticamente al crear imágenes |

---

### Imagen Forense con Guymager

**Guymager** es una herramienta forense de código abierto disponible en **Linux** (viene preinstalada en distribuciones forenses como **Kali Linux** y **CAINE**).

Su función principal es crear **imágenes forenses bit a bit** de discos duros, USBs y otros medios de almacenamiento, garantizando que la copia sea **100% idéntica** al original sin modificarlo.


**Instalación**

Arch:

```bash
sudo pacman -S guymager o yay -S guymager
```

Debian:

```bash
sudo apt install guymager -y
```

Fedora:

```bash
sudo dnf install guymager
```

Si estamos en Linux y no en una máquina virtual para practicar, podemos crear un disco virtual temporal.

Creamos un archivo de `100MB` que simula un disco vacío:
```bash
sudo dd if=/dev/zero of=/tmp/disco_practica.img bs=1M count=100
```


Lo conectamos como un dispositivo virtual con:
```bash
sudo losetup -fP /tmp/disco_practica.img
```

Verificamos que se creó correctamente:
```bash
sudo losetup -l
```

<img src="/budahacksecurity/uploads/md_images/fr/fr.png" style="max-width:100%; border-radius:8px;">

Ejecutamos la herramienta:

```bash
sudo guymager
```

<img src="/budahacksecurity/uploads/md_images/fr/fr2.png" style="max-width:100%; border-radius:8px;">

Podemos ver nuestros discos y el disco virtual que acabamos de crear. Comenzamos con la Adquisición.

1. Click derecho sobre `/dev/loop0` nuestro disco virtual
2. Seleccionar **Acquire image**

Se abrirá la siguiente ventana de configuración:

<img src="/budahacksecurity/uploads/md_images/fr/fr3.png" style="max-width:100%; border-radius:8px;">

La llenamos con los siguientes datos:

<img src="/budahacksecurity/uploads/md_images/fr/fr4.png" style="max-width:100%; border-radius:8px;">


### Configuración de Adquisición en Guymager

**Formato de Imagen**

| Campo | ¿Para qué sirve? |
| --- | --- |
| **Linux dd raw image** | Formato forense estándar, copia pura bit a bit |
| **Expert Witness Format (.Exx)** | Formato propietario con metadatos adicionales, usado en tribunales |
| **Split image files** | Divide la imagen en partes de 2047MB para sistemas FAT32 |

**Metadatos del Caso**

| Campo | Tu valor | ¿Para qué sirve? |
|---|---|---|
| **Case number** | `LAB-01` | Identificador único del caso forense |
| **Evidence number** | vacío | Número de evidencia dentro del caso |
| **Examiner** | `bda` | Nombre del investigador forense responsable |
| **Description** | `Bit-by-bit forensic image practice` | Descripción del propósito de la adquisición |
| **Notes** | vacío | Notas adicionales del investigador |

**Destino**

| Campo | Tu valor | ¿Para qué sirve? |
|---|---|---|
| **Image directory** | `/tmp/` | Carpeta donde se guardará la imagen forense |
| **Image filename** | `imagen_forense` | Nombre del archivo de imagen resultante |
| **Info filename** | `imagen_forense_info` | Archivo de texto con el reporte de la adquisición |

**Hash y Verificación**

| Campo | ¿Para qué sirve? |
| --- | --- |
| **Calculate MD5** | Genera hash MD5 para verificar la integridad |
| **Calculate SHA-1** | Hash alternativo, menos seguro que SHA-256 |
| **Calculate SHA-256** | Hash más seguro y estándar actual en la informática forense |
| **Re-read source after acquisition** | Vuelve a leer el disco original para comparación (tarda el doble) |
| **Verify image after acquisition** | Verifica que la imagen creada sea idéntica al original |

3. Presionamos Start

<img src="/budahacksecurity/uploads/md_images/fr/fr5.png" style="max-width:100%; border-radius:8px;">

La imagen se creó correctamente. Ahora visualizamos los hashes de la imagen:

```bash
cat /tmp/imagen_forense_info.info
```

Resultado:

```python
Info  path and file name: /tmp/imagen_forense_info.info
Hash calculation        : MD5 and SHA-256
Source verification     : off
Image verification      : on

No bad sectors encountered during acquisition.
State: Finished successfully

MD5 hash                   : 2f282b84e7e608d5852449ed940bfc51
MD5 hash verified source   : --
MD5 hash verified image    : 2f282b84e7e608d5852449ed940bfc51
SHA1 hash                  : --
SHA1 hash verified source  : --
SHA1 hash verified image   : --
SHA256 hash                : 20492a4d0d84f8beb1767f6616229f85d44c2827b64bdbfb260ee12fa1109e0e
SHA256 hash verified source: --
SHA256 hash verified image : 20492a4d0d84f8beb1767f6616229f85d44c2827b64bdbfb260ee12fa1109e0e
Image verification OK. The image contains exactly the data that was written.

Acquisition started : 2026-02-26 20:44:59 (ISO format YYYY-MM-DD HH:MM:SS)
Verification started: 2026-02-26 20:45:00
Ended               : 2026-02-26 20:45:00 (0 hours, 0 minutes and 0 seconds)
Acquisition speed   : 100.00 MByte/s (0 hours, 0 minutes and 1 seconds)
Verification speed  : 100.00 MByte/s (0 hours, 0 minutes and 1 seconds)


Generated image files and their MD5 hashes
==========================================

No MD5 hashes available (configuration parameter CalcImageFileMD5 is off)
MD5                               Image file
n/a                               imagen_forense.000

```

Los hashes MD5 y SHA-256 de la imagen coinciden con el original, confirmando que la evidencia fue adquirida sin alteraciones, garantizando su **integridad y autenticidad** como evidencia forense válida.

> Más adelante veremos cómo obtener nuestra evidencia de adquisición bit a bit con **dd / dcfldd** y **FTK Imager**

---

### Evidencia Basada en Host

La evidencia basada en host varía en naturaleza. El término **volatilidad** se refiere a la persistencia de los datos en un sistema, donde los **datos volátiles** son información que desaparece después de eventos como cierres de sesión o apagados del sistema.

Un tipo crucial de evidencia volátil es la **memoria activa del sistema (RAM)**, ya que contiene información valiosa como procesos en ejecución, conexiones de red activas, credenciales en memoria y artefactos de malware que se perderían al apagar el equipo.

---

**Tipos de Evidencia en un Host**

| Tipo | Ejemplos | ¿Se pierde al apagar? |
| --- | --- | --- |
| **Volátil** | RAM, procesos activos, conexiones de red, caché | Sí |
| **No Volátil** | Disco duro, logs, registros, archivos del sistema | No |

---

**Herramientas para Adquisición de Evidencia en Host**

| Herramienta | Tipo de Evidencia | Sistema | Descripción |
| --- | --- | --- | --- |
| **WinPmem** | Memoria RAM | Windows | Captura volcado de RAM en sistemas activos |
| **DumpIt** | Memoria RAM | Windows | Volcado rápido de RAM con un solo clic |
| **LiME** | Memoria RAM | Linux | Módulo del kernel para extracción de RAM en vivo |
| **Volatility** | Análisis de RAM | Win/Linux/Mac | Analiza volcados de memoria para extraer artefactos |

### Usando LiME para Adquirir Memoria

**LiME (Linux Memory Extractor)** es un módulo del kernel de Linux que permite capturar el contenido completo de la **memoria RAM** de un sistema en vivo.

> Nota importante: LiME necesita compilarse contra el **kernel exacto** de tu sistema. Por eso primero necesitamos instalar las herramientas de compilación.


**Arch:**

```bash
sudo pacman -S git make gcc linux-headers
```

Luego:

```bash
uname -r
```

Clonamos el repositorio oficial de LiME:

```bash
git clone https://github.com/504ensicsLabs/LiME.git
cd LiME/src
```

Ahora compilamos LiME contra nuestro kernel `6.13.9-arch1-2`:

```bash
make
```

Si obtienes un error de compilación asegúrate de tener instalados los headers de tu kernel:

```bash
sudo pacman -S linux-headers
```

**Debian / Ubuntu:**

```bash
sudo apt install git make gcc linux-headers-$(uname -r) -y
```

**Fedora:**

```bash
sudo dnf install git make gcc kernel-devel-$(uname -r)
```

> Nota importante: En **Debian/Kali y Fedora** el comando incluye `$(uname -r)` directamente para instalar automáticamente los headers correspondientes a tu kernel actual. En Arch los headers ya coinciden automáticamente.


Una vez que `LiME` está compilado procedemos a capturar la **RAM**:

```bash
sudo insmod ~/Desktop/herramientas/LiME/src/lime.ko path=/tmp/ram_captura.lime format=lime
```

> El nombre del archivo compilado incluye la versión del kernel. Verifica el nombre exacto con `ls` antes de ejecutar `insmod`.

| Parámetro | Explicación |
|---|---|
| `insmod` | Carga el módulo del kernel LiME |
| `lime.ko` | El módulo compilado |
| `path=/tmp/ram_captura.lime` | Dónde se guardará el volcado de RAM |
| `format=lime` | Formato estándar compatible con Volatility |

> El volcado puede tardar dependiendo de cuánta RAM tengas. Mientras se ejecuta **no verás progreso**, simplemente espera hasta que vuelva el prompt.

Verificamos que el archivo se creó:

```bash
ls -lh /tmp/ram_captura.lime

Permissions Size User Date Modified Name
.r--r--r--  8.2G root 26 Feb 22:30   /tmp/ram_captura.lime
```

Generamos el hash del volcado para documentar su integridad:

```
md5sum /tmp/ram_captura.lime

790aba5f212306df7e8a7b07485f1a6c  /tmp/ram_captura.lime

sha256sum /tmp/ram_captura.lime

2794fd545fc2620ae45b4d29b372ff7ae1ee8bd21f035ce4c298bf5a2fd1de6e  /tmp/ram_captura.lime

```

> Puede tardar dependiendo del tamaño de la memoria


---

### Triaje Rápido

El **triaje rápido** es el proceso de recolectar rápidamente la evidencia más importante de un sistema sospechoso o comprometido, con el objetivo de determinar en el menor tiempo posible qué pasó, cuándo y cómo.

A diferencia de un análisis forense completo que puede tomar horas, el triaje se enfoca en recolectar únicamente los **artefactos clave** del sistema sin necesidad de apagarlo, permitiendo una acción rápida durante un incidente activo.

| Herramienta | Tipo de Evidencia | Sistema | Descripción |
| --- | --- | --- | --- |
| **Velociraptor** | Triaje rápido | Win/Linux/Mac | Recolección masiva de artefactos del sistema |
| **KAPE** | Triaje rápido | Windows | Extracción rápida de artefactos forenses de disco |
| **CyLR** | Triaje rápido | Win/Linux/Mac | Recolección automatizada de artefactos forenses |

### Usando Velociraptor

**¿Qué es Velociraptor?**

**Velociraptor** es una herramienta de código abierto para **triaje rápido y respuesta a incidentes**. A diferencia de LiME, que solo captura RAM, Velociraptor puede recolectar en segundos:

- Procesos en ejecución
- Conexiones de red activas
- Usuarios y sesiones
- Archivos modificados recientemente
- Claves de registro (Windows)
- Logs del sistema
- Indicadores de Compromiso (IOCs)

### ¿Cómo funciona?

Velociraptor funciona en modo **cliente-servidor**:

| Componente | Función |
|---|---|
| **Server** | Panel de control donde se ven los resultados |
| **Client** | Instalado en el sistema a investigar |
| **VQL** | Su propio lenguaje de consultas para recolectar artefactos |

### Instalar Velociraptor

Velociraptor es un único binario ejecutable, no requiere una instalación compleja.

**Todos los sistemas Linux (Arch, Debian, Fedora):**

```bash
wget -O velociraptor https://github.com/Velocidex/velociraptor/releases/download/v0.74/velociraptor-v0.74.1-linux-amd64
chmod +x velociraptor
sudo mv velociraptor /usr/local/bin/velociraptor
```

Verificamos la instalación:

```bash
velociraptor version
```

> Velociraptor es un **binario único** — no requiere instalación compleja ni gestor de paquetes. Funciona igual en Arch, Debian y Fedora con el mismo binario.


---
### Configurar el Modo Standalone

En modo standalone Velociraptor funciona como servidor y cliente en la misma máquina, ideal para práctica y documentación.

Generamos la configuración de forma interactiva:

```bash
velociraptor config generate -i
```

El asistente nos hará preguntas de configuración, las respondemos según nuestro entorno:

| Pregunta | Respuesta |
|---|---|
| **What OS?** | Linux |
| **Path to the datastore?** | Enter (por defecto) |
| **The public DNS name?** | `localhost` |
| **Frontend port?** | Enter (por defecto 8000) |
| **GUI port?** | Enter (por defecto 8889) |
| **Restrict VQL functionality?** | No |
| **Use registry for client writeback?** | No |
| **Experimental websocket comms?** | No |

El asistente generará dos archivos:

- `server.config.yaml`

Iniciamos el servidor:

```bash
sudo velociraptor --config server.config.yaml frontend -v
```

<img src="/budahacksecurity/uploads/md_images/fr/fr6.png" style="max-width:100%; border-radius:8px;">

<img src="/budahacksecurity/uploads/md_images/fr/fr7.png" style="max-width:100%; border-radius:8px;">

Ejecutamos el cliente en una nueva terminal:

```bash
sudo velociraptor --config server.config.yaml client -v
```

<img src="/budahacksecurity/uploads/md_images/fr/fr8.png" style="max-width:100%; border-radius:8px;">

### Ejecutar el Triaje

1. Click en tu cliente `C.5f76a0efe6abad1b`
2. Busca el botón **"Collect Artifact"**
3. En la caja de búsqueda escribe `Generic.System.Pstree`
4. Selecciónalo y presiona **Launch**

<img src="/budahacksecurity/uploads/md_images/fr/fr9.png" style="max-width:100%; border-radius:8px;">

Vamos a ver los resultados obtenidos:

<img src="/budahacksecurity/uploads/md_images/fr/fr10.png" style="max-width:100%; border-radius:8px;">

> **Nota:** En este laboratorio se usó la misma máquina como cliente para demostrar la funcionalidad de Velociraptor. En un entorno real el cliente sería el sistema comprometido bajo investigación


---

### Forense de Memoria

El **forense de memoria** es la rama de la informática forense enfocada en la adquisición y análisis de la **memoria RAM** de un sistema. A diferencia del análisis de disco, la memoria RAM contiene información efímera y volátil que solo existe mientras el sistema está encendido.

El análisis de memoria permite descubrir evidencia que **no se encuentra en el disco duro**, como:

- Malware que opera únicamente en memoria _(fileless malware)_
- Credenciales activas y claves de cifrado
- Conexiones de red establecidas
- Procesos maliciosos ocultos o inyectados
- Conversaciones y datos de aplicaciones abiertas

> **Dato clave:** Un atacante sofisticado puede operar completamente en memoria sin tocar el disco, sin dejar rastros después de un reinicio. Por eso el forense de memoria es crítico en la respuesta a incidentes.


---

**Volatility3** es un framework de código abierto desarrollado en Python para el **análisis forense de memoria RAM**. Permite a investigadores y profesionales de seguridad examinar volcados de memoria en busca de evidencia digital, actividad maliciosa y malware.

Es compatible con sistemas **Windows, Linux y macOS** y es utilizado por investigadores militares, fuerzas del orden y académicos en todo el mundo. Es mantenido por **The Volatility Foundation**.

**Capacidades principales:**

| Capacidad | Descripción |
| --- | --- |
| **Procesos** | Lista procesos activos y ocultos en el sistema |
| **Red** | Muestra conexiones de red establecidas |
| **Malware** | Detecta malware que opera únicamente en memoria sin dejar rastros en disco |
| **Credenciales** | Recupera contraseñas y hashes almacenados en memoria |
| **Módulos** | Lista módulos y drivers cargados en el kernel |


**Instalación de Volatility3**

**Arch Linux:**

```bash
sudo pacman -S volatility3
```

**Debian / Ubuntu / Kali:**

```bash
sudo apt install volatility3 -y
```

**Fedora:**

```bash
sudo dnf install volatility3
```


Verificamos:

```bash
vol -h
```

> Nota: El binario usado para la demostración de la herramienta proviene de la plataforma CyberDefenders https://cyberdefenders.org/blueteam-ctf-challenges/redline/


---

**Identificación del Sistema Operativo del Volcado**

Comenzamos identificando el sistema operativo del volcado para usar los plugins correctos:

```bash
vol -f MemoryDump.mem windows.info
```

<img src="/budahacksecurity/uploads/md_images/fr/fr11.png" style="max-width:100%; border-radius:8px;">

Volatility3 detectó automáticamente que el volcado corresponde a un sistema **Windows 10 de 64 bits**, lo cual nos indica qué plugins usar para el análisis.


**Identificación de Procesos Activos**

Listamos todos los procesos activos en memoria para identificar servicios y procesos **no legítimos** o sospechosos que puedan indicar actividad maliciosa en el sistema:

```bash
vol -f MemoryDump.mem windows.pslist
```

Salida:

```rust
Volatility 3 Framework 2.27.0
Progress:  100.00		PDB scanning finished
PID	PPID	ImageFileName	Offset(V)	Threads	Handles	SessionId	Wow64	CreateTime	ExitTime	File output

4	0	System	0xad8185883180	157	-	N/A	False	2023-05-21 22:27:10.000000 UTC	N/A	Disabled
108	4	Registry	0xad81858f2080	4	-	N/A	False	2023-05-21 22:26:54.000000 UTC	N/A	Disabled
332	4	smss.exe	0xad81860dc040	2	-	N/A	False	2023-05-21 22:27:10.000000 UTC	N/A	Disabled
452	444	csrss.exe	0xad81861cd080	12	-	0	False	2023-05-21 22:27:22.000000 UTC	N/A	Disabled
528	520	csrss.exe	0xad8186f1b140	14	-	1	False	2023-05-21 22:27:25.000000 UTC	N/A	Disabled
552	444	wininit.exe	0xad8186f2b080	1	-	0	False	2023-05-21 22:27:25.000000 UTC	N/A	Disabled
588	520	winlogon.exe	0xad8186f450c0	5	-	1	False	2023-05-21 22:27:25.000000 UTC	N/A	Disabled
676	552	services.exe	0xad8186f4d080	7	-	0	False	2023-05-21 22:27:29.000000 UTC	N/A	Disabled
696	552	lsass.exe	0xad8186fc6080	10	-	0	False	2023-05-21 22:27:29.000000 UTC	N/A	Disabled
824	676	svchost.exe	0xad818761d240	22	-	0	False	2023-05-21 22:27:32.000000 UTC	N/A	Disabled
852	552	fontdrvhost.ex	0xad818761b0c0	5	-	0	False	2023-05-21 22:27:33.000000 UTC	N/A	Disabled
860	588	fontdrvhost.ex	0xad818761f140	5	-	1	False	2023-05-21 22:27:33.000000 UTC	N/A	Disabled
952	676	svchost.exe	0xad81876802c0	12	-	0	False	2023-05-21 22:27:36.000000 UTC	N/A	Disabled
1016	588	dwm.exe	0xad81876e4340	15	-	1	False	2023-05-21 22:27:38.000000 UTC	N/A	Disabled
448	676	svchost.exe	0xad8187721240	54	-	0	False	2023-05-21 22:27:41.000000 UTC	N/A	Disabled
752	676	svchost.exe	0xad8187758280	21	-	0	False	2023-05-21 22:27:43.000000 UTC	N/A	Disabled
1012	676	svchost.exe	0xad818774c080	19	-	0	False	2023-05-21 22:27:43.000000 UTC	N/A	Disabled
1196	676	svchost.exe	0xad81877972c0	34	-	0	False	2023-05-21 22:27:46.000000 UTC	N/A	Disabled
1280	4	MemCompression	0xad8187835080	62	-	N/A	False	2023-05-21 22:27:49.000000 UTC	N/A	Disabled
1376	676	svchost.exe	0xad81878020c0	15	-	0	False	2023-05-21 22:27:49.000000 UTC	N/A	Disabled
1448	676	svchost.exe	0xad818796c2c0	30	-	0	False	2023-05-21 22:27:52.000000 UTC	N/A	Disabled
1496	676	svchost.exe	0xad81879752c0	12	-	0	False	2023-05-21 22:27:52.000000 UTC	N/A	Disabled
1644	676	svchost.exe	0xad8187a112c0	6	-	0	False	2023-05-21 22:27:58.000000 UTC	N/A	Disabled
1652	676	svchost.exe	0xad8187a2d2c0	10	-	0	False	2023-05-21 22:27:58.000000 UTC	N/A	Disabled
1840	676	spoolsv.exe	0xad8187acb200	10	-	0	False	2023-05-21 22:28:03.000000 UTC	N/A	Disabled
1892	676	svchost.exe	0xad8187b34080	14	-	0	False	2023-05-21 22:28:05.000000 UTC	N/A	Disabled
2024	676	svchost.exe	0xad8187b65240	7	-	0	False	2023-05-21 22:28:11.000000 UTC	N/A	Disabled
2076	676	svchost.exe	0xad8187b94080	10	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	Disabled
2144	676	vmtoolsd.exe	0xad81896ab080	11	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	Disabled
2152	676	vm3dservice.ex	0xad81896ae240	2	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	Disabled
2200	676	VGAuthService.	0xad81896b3300	2	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	Disabled
2404	2152	vm3dservice.ex	0xad8186619200	2	-	1	False	2023-05-21 22:28:32.000000 UTC	N/A	Disabled
3028	676	dllhost.exe	0xad8185907080	12	-	0	False	2023-05-21 22:29:20.000000 UTC	N/A	Disabled
832	676	msdtc.exe	0xad8185861280	9	-	0	False	2023-05-21 22:29:25.000000 UTC	N/A	Disabled
1232	676	svchost.exe	0xad8186f4a2c0	7	-	0	False	2023-05-21 22:29:39.000000 UTC	N/A	Disabled
1392	448	sihost.exe	0xad8189e94280	11	-	1	False	2023-05-21 22:30:08.000000 UTC	N/A	Disabled
1064	676	svchost.exe	0xad8189d7c2c0	15	-	1	False	2023-05-21 22:30:09.000000 UTC	N/A	Disabled
1600	448	taskhostw.exe	0xad8189d07300	10	-	1	False	2023-05-21 22:30:09.000000 UTC	N/A	Disabled
3204	752	ctfmon.exe	0xad8189c8b280	12	-	1	False	2023-05-21 22:30:11.000000 UTC	N/A	Disabled
3556	588	userinit.exe	0xad818c02f340	0	-	1	False	2023-05-21 22:30:28.000000 UTC	2023-05-21 22:30:43.000000 UTC	Disabled
3580	3556	explorer.exe	0xad818c047340	76	-	1	False	2023-05-21 22:30:28.000000 UTC	N/A	Disabled
3944	824	WmiPrvSE.exe	0xad818c054080	13	-	0	False	2023-05-21 22:30:44.000000 UTC	N/A	Disabled
3004	676	svchost.exe	0xad818c4212c0	7	-	0	False	2023-05-21 22:30:55.000000 UTC	N/A	Disabled
1116	676	svchost.exe	0xad818c426080	6	-	1	False	2023-05-21 22:31:00.000000 UTC	N/A	Disabled
3160	824	StartMenuExper	0xad818cad3240	14	-	1	False	2023-05-21 22:31:21.000000 UTC	N/A	Disabled
4116	824	RuntimeBroker.	0xad818cd93300	3	-	1	False	2023-05-21 22:31:24.000000 UTC	N/A	Disabled
4228	676	SearchIndexer.	0xad818ce06240	15	-	0	False	2023-05-21 22:31:27.000000 UTC	N/A	Disabled
4448	824	RuntimeBroker.	0xad818c09a080	9	-	1	False	2023-05-21 22:31:33.000000 UTC	N/A	Disabled
464	3580	SecurityHealth	0xad818979d080	3	-	1	False	2023-05-21 22:31:59.000000 UTC	N/A	Disabled
3252	3580	vmtoolsd.exe	0xad8189796300	8	-	1	False	2023-05-21 22:31:59.000000 UTC	N/A	Disabled
5136	676	SecurityHealth	0xad818d374280	7	-	0	False	2023-05-21 22:32:01.000000 UTC	N/A	Disabled
5328	3580	msedge.exe	0xad818d0980c0	54	-	1	False	2023-05-21 22:32:02.000000 UTC	N/A	Disabled
4396	5328	msedge.exe	0xad818d515080	7	-	1	False	2023-05-21 22:32:19.000000 UTC	N/A	Disabled
1144	5328	msedge.exe	0xad818d75f080	18	-	1	False	2023-05-21 22:32:38.000000 UTC	N/A	Disabled
4544	5328	msedge.exe	0xad818d75b080	14	-	1	False	2023-05-21 22:32:39.000000 UTC	N/A	Disabled
5340	5328	msedge.exe	0xad818d7b3080	10	-	1	False	2023-05-21 22:32:39.000000 UTC	N/A	Disabled
5704	824	RuntimeBroker.	0xad8185962080	5	-	1	False	2023-05-21 22:32:44.000000 UTC	N/A	Disabled
1764	824	dllhost.exe	0xad818d176080	7	-	1	False	2023-05-21 22:32:48.000000 UTC	N/A	Disabled
1916	824	SearchApp.exe	0xad818d099080	24	-	1	False	2023-05-21 22:33:05.000000 UTC	N/A	Disabled
6200	676	SgrmBroker.exe	0xad818d09f080	7	-	0	False	2023-05-21 22:33:42.000000 UTC	N/A	Disabled
6696	676	svchost.exe	0xad818c532080	8	-	0	False	2023-05-21 22:34:07.000000 UTC	N/A	Disabled
7312	824	ApplicationFra	0xad818e84f300	10	-	1	False	2023-05-21 22:35:44.000000 UTC	N/A	Disabled
7772	676	svchost.exe	0xad818e88e140	3	-	0	False	2023-05-21 22:36:03.000000 UTC	N/A	Disabled
6724	3580	Outline.exe	0xad818e578080	0	-	1	True	2023-05-21 22:36:09.000000 UTC	2023-05-21 23:01:24.000000 UTC	Disabled
4224	6724	Outline.exe	0xad818e88b080	0	-	1	True	2023-05-21 22:36:23.000000 UTC	2023-05-21 23:01:24.000000 UTC	Disabled
7160	824	SearchApp.exe	0xad818ccc4080	57	-	1	False	2023-05-21 22:39:13.000000 UTC	N/A	Disabled
4628	6724	tun2socks.exe	0xad818de82340	0	-	1	True	2023-05-21 22:40:10.000000 UTC	2023-05-21 23:01:24.000000 UTC	Disabled
6048	448	taskhostw.exe	0xad818dc5d080	5	-	1	False	2023-05-21 22:40:20.000000 UTC	N/A	Disabled
8264	824	RuntimeBroker.	0xad818eec8080	4	-	1	False	2023-05-21 22:40:33.000000 UTC	N/A	Disabled
3608	676	svchost.exe	0xad818d07a080	3	-	0	False	2023-05-21 22:41:28.000000 UTC	N/A	Disabled
6644	824	SkypeApp.exe	0xad818d3ac080	49	-	1	False	2023-05-21 22:41:52.000000 UTC	N/A	Disabled
5656	824	RuntimeBroker.	0xad81876e8080	0	-	1	False	2023-05-21 21:58:19.000000 UTC	2023-05-21 22:02:01.000000 UTC	Disabled
8952	824	TextInputHost.	0xad818e6db080	10	-	1	False	2023-05-21 21:59:11.000000 UTC	N/A	Disabled
5808	824	HxTsr.exe	0xad818de5d080	0	-	1	False	2023-05-21 21:59:58.000000 UTC	2023-05-21 22:07:45.000000 UTC	Disabled
2388	5328	msedge.exe	0xad818e54c340	18	-	1	False	2023-05-21 22:05:35.000000 UTC	N/A	Disabled
6292	5328	msedge.exe	0xad818d7a1080	20	-	1	False	2023-05-21 22:06:15.000000 UTC	N/A	Disabled
3876	448	taskhostw.exe	0xad8189b30080	8	-	1	False	2023-05-21 22:08:02.000000 UTC	N/A	Disabled
372	824	SkypeBackgroun	0xad8186f49080	3	-	1	False	2023-05-21 22:10:00.000000 UTC	N/A	Disabled
1120	676	MsMpEng.exe	0xad818945c080	12	-	0	False	2023-05-21 22:10:01.000000 UTC	N/A	Disabled
6076	824	ShellExperienc	0xad818eb18080	14	-	1	False	2023-05-21 22:11:36.000000 UTC	N/A	Disabled
7336	824	RuntimeBroker.	0xad818e8bb080	2	-	1	False	2023-05-21 22:11:39.000000 UTC	N/A	Disabled
7964	5328	msedge.exe	0xad818dee5080	19	-	1	False	2023-05-21 22:22:09.000000 UTC	N/A	Disabled
6544	5328	msedge.exe	0xad818c0ea080	18	-	1	False	2023-05-21 22:22:35.000000 UTC	N/A	Disabled
5964	676	svchost.exe	0xad818ef86080	5	-	0	False	2023-05-21 22:27:56.000000 UTC	N/A	Disabled
8896	5328	msedge.exe	0xad8187a39080	18	-	1	False	2023-05-21 22:28:21.000000 UTC	N/A	Disabled
5156	5328	msedge.exe	0xad818c553080	14	-	1	False	2023-05-21 22:28:22.000000 UTC	N/A	Disabled
5896	8844	oneetx.exe	0xad8189b41080	5	-	1	True	2023-05-21 22:30:56.000000 UTC	N/A	Disabled
7732	5896	rundll32.exe	0xad818d1912c0	1	-	1	True	2023-05-21 22:31:53.000000 UTC	N/A	Disabled
6324	1496	audiodg.exe	0xad818df2e080	4	-	0	False	2023-05-21 22:42:56.000000 UTC	N/A	Disabled
2228	3580	FTK Imager.exe	0xad818d143080	10	-	1	False	2023-05-21 22:43:56.000000 UTC	N/A	Disabled
5636	3580	notepad.exe	0xad818db45080	1	-	1	False	2023-05-21 22:46:50.000000 UTC	N/A	Disabled
2044	676	svchost.exe	0xad8189b27080	28	-	0	False	2023-05-21 22:49:29.000000 UTC	N/A	Disabled
8708	676	svchost.exe	0xad818d431080	5	-	0	False	2023-05-21 22:57:33.000000 UTC	N/A	Disabled
5476	676	svchost.exe	0xad818e752080	9	-	0	False	2023-05-21 22:58:08.000000 UTC	N/A	Disabled
6596	676	TrustedInstall	0xad818dc88080	4	-	0	False	2023-05-21 22:58:13.000000 UTC	N/A	Disabled
2332	824	TiWorker.exe	0xad818e780080	4	-	0	False	2023-05-21 22:58:13.000000 UTC	N/A	Disabled
4340	676	VSSVC.exe	0xad818e888080	3	-	0	False	2023-05-21 23:01:06.000000 UTC	N/A	Disabled
7540	824	smartscreen.ex	0xad818e893080	14	-	1	False	2023-05-21 23:02:26.000000 UTC	N/A	Disabled
8920	3580	FTK Imager.exe	0xad818ef81080	20	-	1	False	2023-05-21 23:02:28.000000 UTC	N/A	Disabled
5480	448	oneetx.exe	0xad818d3d6080	6	-	1	True	2023-05-21 23:03:00.000000 UTC	N/A	Disabled
```

De la lista de procesos identificamos los siguientes **procesos sospechosos**:

| PID | Proceso | PPID | Observación |
| --- | --- | --- | --- |
| **5896** | `oneetx.exe` | 8844 | Proceso desconocido, padre inexistente |
| **5480** | `oneetx.exe` | 448 | Segunda instancia sospechosa |
| **7732** | `rundll32.exe` | 5896 | Hijo de oneetx.exe — técnica común de malware |
| **6724** | `Outline.exe` | 3580 | VPN sospechosa, ya finalizada |
| **4628** | `tun2socks.exe` | 6724 | Herramienta de tunelización de red |

**Procesos legítimos identificados:**

| PID | Proceso | Descripción |
|---|---|---|
| 4 | `System` | Proceso del sistema |
| 676 | `services.exe` | Administrador de servicios de Windows |
| 3580 | `explorer.exe` | Explorador de Windows |
| 2228 | `FTK Imager.exe` | Herramienta forense |
| 1120 | `MsMpEng.exe` | Windows Defender |

---

> **Hallazgo clave:** El proceso `oneetx.exe` es altamente sospechoso — no es un proceso nativo de Windows y lanzó un hijo `rundll32.exe`, una técnica común usada por el malware para inyectar código.


Listamos el árbol de procesos para confirmar la jerarquía y obtener las rutas de ejecución:

```bash
vol -f MemoryDump.mem windows.pstree
```

Salida:

```bash
Volatility 3 Framework 2.27.0
Progress:  100.00		PDB scanning finished
PID	PPID	ImageFileName	Offset(V)	Threads	Handles	SessionId	Wow64	CreateTime	ExitTime	Audit	Cmd	Path

4	0	System	0xad8185883180	157	-	N/A	False	2023-05-21 22:27:10.000000 UTC	N/A	-	-	-
* 1280	4	MemCompression	0xad8187835080	62	-	N/A	False	2023-05-21 22:27:49.000000 UTC	N/A	MemCompression	-	-
* 108	4	Registry	0xad81858f2080	4	-	N/A	False	2023-05-21 22:26:54.000000 UTC	N/A	Registry	-	-
* 332	4	smss.exe	0xad81860dc040	2	-	N/A	False	2023-05-21 22:27:10.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\smss.exe	-	-
452	444	csrss.exe	0xad81861cd080	12	-	0	False	2023-05-21 22:27:22.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\csrss.exe	-	-
528	520	csrss.exe	0xad8186f1b140	14	-	1	False	2023-05-21 22:27:25.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\csrss.exe		
552	444	wininit.exe	0xad8186f2b080	1	-	0	False	2023-05-21 22:27:25.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\wininit.exe	-	-
* 696	552	lsass.exe	0xad8186fc6080	10	-	0	False	2023-05-21 22:27:29.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\lsass.exe	C:\Windows\system32\lsass.exe	C:\Windows\system32\lsass.exe
* 676	552	services.exe	0xad8186f4d080	7	-	0	False	2023-05-21 22:27:29.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\services.exe	C:\Windows\system32\services.exe	C:\Windows\system32\services.exe
** 4228	676	SearchIndexer.	0xad818ce06240	15	-	0	False	2023-05-21 22:31:27.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\SearchIndexer.exe	C:\Windows\system32\SearchIndexer.exe /Embedding	C:\Windows\system32\SearchIndexer.exe
** 8708	676	svchost.exe	0xad818d431080	5	-	0	False	2023-05-21 22:57:33.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 5136	676	SecurityHealth	0xad818d374280	7	-	0	False	2023-05-21 22:32:01.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\SecurityHealthService.exe	-	-
** 2200	676	VGAuthService.	0xad81896b3300	2	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files\VMware\VMware Tools\VMware VGAuth\VGAuthService.exe	-	-
** 3608	676	svchost.exe	0xad818d07a080	3	-	0	False	2023-05-21 22:41:28.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 2076	676	svchost.exe	0xad8187b94080	10	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\System32\svchost.exe -k utcsvc -p	C:\Windows\System32\svchost.exe
** 1448	676	svchost.exe	0xad818796c2c0	30	-	0	False	2023-05-21 22:27:52.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\System32\svchost.exe -k NetworkService -p	C:\Windows\System32\svchost.exe
** 1064	676	svchost.exe	0xad8189d7c2c0	15	-	1	False	2023-05-21 22:30:09.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k UnistackSvcGroup	C:\Windows\system32\svchost.exe
** 6696	676	svchost.exe	0xad818c532080	8	-	0	False	2023-05-21 22:34:07.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 1196	676	svchost.exe	0xad81877972c0	34	-	0	False	2023-05-21 22:27:46.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k LocalService -p	C:\Windows\system32\svchost.exe
** 1840	676	spoolsv.exe	0xad8187acb200	10	-	0	False	2023-05-21 22:28:03.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\spoolsv.exe	-	-
** 952	676	svchost.exe	0xad81876802c0	12	-	0	False	2023-05-21 22:27:36.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k RPCSS -p	C:\Windows\system32\svchost.exe
** 824	676	svchost.exe	0xad818761d240	22	-	0	False	2023-05-21 22:27:32.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k DcomLaunch -p	C:\Windows\system32\svchost.exe
*** 7312	824	ApplicationFra	0xad818e84f300	10	-	1	False	2023-05-21 22:35:44.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\ApplicationFrameHost.exe	C:\Windows\system32\ApplicationFrameHost.exe -Embedding	C:\Windows\system32\ApplicationFrameHost.exe
*** 4116	824	RuntimeBroker.	0xad818cd93300	3	-	1	False	2023-05-21 22:31:24.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\RuntimeBroker.exe	-	-
*** 5656	824	RuntimeBroker.	0xad81876e8080	0	-	1	False	2023-05-21 21:58:19.000000 UTC	2023-05-21 22:02:01.000000 UTC	\Device\HarddiskVolume3\Windows\System32\RuntimeBroker.exe	-	-
*** 2332	824	TiWorker.exe	0xad818e780080	4	-	0	False	2023-05-21 22:58:13.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\WinSxS\amd64_microsoft-windows-servicingstack_31bf3856ad364e35_10.0.19041.1940_none_7dd80d767cb5c7b0\TiWorker.exe	-	-
*** 7336	824	RuntimeBroker.	0xad818e8bb080	2	-	1	False	2023-05-21 22:11:39.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\RuntimeBroker.exe	-	-
*** 5808	824	HxTsr.exe	0xad818de5d080	0	-	1	False	2023-05-21 21:59:58.000000 UTC	2023-05-21 22:07:45.000000 UTC	\Device\HarddiskVolume3\Program Files\WindowsApps\microsoft.windowscommunicationsapps_16005.11629.20316.0_x64__8wekyb3d8bbwe\HxTsr.exe	-	-
*** 7160	824	SearchApp.exe	0xad818ccc4080	57	-	1	False	2023-05-21 22:39:13.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\SystemApps\Microsoft.Windows.Search_cw5n1h2txyewy\SearchApp.exe	-	-
*** 6076	824	ShellExperienc	0xad818eb18080	14	-	1	False	2023-05-21 22:11:36.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\SystemApps\ShellExperienceHost_cw5n1h2txyewy\ShellExperienceHost.exe	--
*** 5704	824	RuntimeBroker.	0xad8185962080	5	-	1	False	2023-05-21 22:32:44.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\RuntimeBroker.exe	C:\Windows\System32\RuntimeBroker.exe -Embedding	C:\Windows\System32\RuntimeBroker.exe
*** 8264	824	RuntimeBroker.	0xad818eec8080	4	-	1	False	2023-05-21 22:40:33.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\RuntimeBroker.exe	-	-
*** 3160	824	StartMenuExper	0xad818cad3240	14	-	1	False	2023-05-21 22:31:21.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\SystemApps\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\StartMenuExperienceHost.exe	"C:\Windows\SystemApps\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\StartMenuExperienceHost.exe" -ServerName:App.AppXywbrabmsek0gm3tkwpr5kwzbs55tkqay.mca	C:\Windows\SystemApps\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\StartMenuExperienceHost.exe
*** 4448	824	RuntimeBroker.	0xad818c09a080	9	-	1	False	2023-05-21 22:31:33.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\RuntimeBroker.exe	C:\Windows\System32\RuntimeBroker.exe -Embedding	C:\Windows\System32\RuntimeBroker.exe
*** 1764	824	dllhost.exe	0xad818d176080	7	-	1	False	2023-05-21 22:32:48.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\dllhost.exe		
*** 3944	824	WmiPrvSE.exe	0xad818c054080	13	-	0	False	2023-05-21 22:30:44.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\wbem\WmiPrvSE.exe	C:\Windows\system32\wbem\wmiprvse.exe	C:\Windows\system32\wbem\wmiprvse.exe
*** 6644	824	SkypeApp.exe	0xad818d3ac080	49	-	1	False	2023-05-21 22:41:52.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files\WindowsApps\Microsoft.SkypeApp_14.53.77.0_x64__kzf8qxf38zg5c\SkypeApp.exe	-	-
*** 372	824	SkypeBackgroun	0xad8186f49080	3	-	1	False	2023-05-21 22:10:00.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files\WindowsApps\Microsoft.SkypeApp_14.53.77.0_x64__kzf8qxf38zg5c\SkypeBackgroundHost.exe	-	-
*** 7540	824	smartscreen.ex	0xad818e893080	14	-	1	False	2023-05-21 23:02:26.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\smartscreen.exe	C:\Windows\System32\smartscreen.exe -Embedding	C:\Windows\System32\smartscreen.exe
*** 8952	824	TextInputHost.	0xad818e6db080	10	-	1	False	2023-05-21 21:59:11.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\SystemApps\MicrosoftWindows.Client.CBS_cw5n1h2txyewy\TextInputHost.exe	"C:\Windows\SystemApps\MicrosoftWindows.Client.CBS_cw5n1h2txyewy\TextInputHost.exe" -ServerName:InputApp.AppXjd5de1g66v206tj52m9d0dtpppx4cgpn.mca	C:\Windows\SystemApps\MicrosoftWindows.Client.CBS_cw5n1h2txyewy\TextInputHost.exe
*** 1916	824	SearchApp.exe	0xad818d099080	24	-	1	False	2023-05-21 22:33:05.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\SystemApps\Microsoft.Windows.Search_cw5n1h2txyewy\SearchApp.exe	-	-
** 6200	676	SgrmBroker.exe	0xad818d09f080	7	-	0	False	2023-05-21 22:33:42.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\SgrmBroker.exe	-	-
** 3004	676	svchost.exe	0xad818c4212c0	7	-	0	False	2023-05-21 22:30:55.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k LocalServiceAndNoImpersonation -p	C:\Windows\system32\svchost.exe
** 448	676	svchost.exe	0xad8187721240	54	-	0	False	2023-05-21 22:27:41.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k netsvcs -p	C:\Windows\system32\svchost.exe
*** 1600	448	taskhostw.exe	0xad8189d07300	10	-	1	False	2023-05-21 22:30:09.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\taskhostw.exe	-	-
*** 6048	448	taskhostw.exe	0xad818dc5d080	5	-	1	False	2023-05-21 22:40:20.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\taskhostw.exe	-	-
*** 3876	448	taskhostw.exe	0xad8189b30080	8	-	1	False	2023-05-21 22:08:02.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\taskhostw.exe	-	-
*** 5480	448	oneetx.exe	0xad818d3d6080	6	-	1	True	2023-05-21 23:03:00.000000 UTC	N/A	\Device\HarddiskVolume3\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe	-	-
*** 1392	448	sihost.exe	0xad8189e94280	11	-	1	False	2023-05-21 22:30:08.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\sihost.exe	sihost.exe	C:\Windows\system32\sihost.exe
** 832	676	msdtc.exe	0xad8185861280	9	-	0	False	2023-05-21 22:29:25.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\msdtc.exe	-	-
** 6596	676	TrustedInstall	0xad818dc88080	4	-	0	False	2023-05-21 22:58:13.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\servicing\TrustedInstaller.exe	-	-
** 5964	676	svchost.exe	0xad818ef86080	5	-	0	False	2023-05-21 22:27:56.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 1232	676	svchost.exe	0xad8186f4a2c0	7	-	0	False	2023-05-21 22:29:39.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 3028	676	dllhost.exe	0xad8185907080	12	-	0	False	2023-05-21 22:29:20.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\dllhost.exe	C:\Windows\system32\dllhost.exe /Processid:{02D4B3F1-FD88-11D1-960D-00805FC79235}	C:\Windows\system32\dllhost.exe
** 1496	676	svchost.exe	0xad81879752c0	12	-	0	False	2023-05-21 22:27:52.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\System32\svchost.exe -k LocalServiceNetworkRestricted -p	C:\Windows\System32\svchost.exe
*** 6324	1496	audiodg.exe	0xad818df2e080	4	-	0	False	2023-05-21 22:42:56.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\audiodg.exe	-	-
** 1116	676	svchost.exe	0xad818c426080	6	-	1	False	2023-05-21 22:31:00.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k ClipboardSvcGroup -p	C:\Windows\system32\svchost.exe
** 7772	676	svchost.exe	0xad818e88e140	3	-	0	False	2023-05-21 22:36:03.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 1376	676	svchost.exe	0xad81878020c0	15	-	0	False	2023-05-21 22:27:49.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k LocalServiceNoNetwork -p	C:\Windows\system32\svchost.exe
** 2144	676	vmtoolsd.exe	0xad81896ab080	11	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files\VMware\VMware Tools\vmtoolsd.exe	"C:\Program Files\VMware\VMware Tools\vmtoolsd.exe"	C:\Program Files\VMware\VMware Tools\vmtoolsd.exe
** 1120	676	MsMpEng.exe	0xad818945c080	12	-	0	False	2023-05-21 22:10:01.000000 UTC	N/A	\Device\HarddiskVolume3\ProgramData\Microsoft\Windows Defender\Platform\4.18.2304.8-0\MsMpEng.exe		
** 1892	676	svchost.exe	0xad8187b34080	14	-	0	False	2023-05-21 22:28:05.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k LocalServiceNoNetworkFirewall -p	C:\Windows\system32\svchost.exe
** 5476	676	svchost.exe	0xad818e752080	9	-	0	False	2023-05-21 22:58:08.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\System32\svchost.exe -k NetworkService -p	C:\Windows\System32\svchost.exe
** 2024	676	svchost.exe	0xad8187b65240	7	-	0	False	2023-05-21 22:28:11.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 2152	676	vm3dservice.ex	0xad81896ae240	2	-	0	False	2023-05-21 22:28:19.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\vm3dservice.exe	-	-
*** 2404	2152	vm3dservice.ex	0xad8186619200	2	-	1	False	2023-05-21 22:28:32.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\vm3dservice.exe	-	-
** 1644	676	svchost.exe	0xad8187a112c0	6	-	0	False	2023-05-21 22:27:58.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	-	-
** 752	676	svchost.exe	0xad8187758280	21	-	0	False	2023-05-21 22:27:43.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\System32\svchost.exe -k LocalSystemNetworkRestricted -p	C:\Windows\System32\svchost.exe
*** 3204	752	ctfmon.exe	0xad8189c8b280	12	-	1	False	2023-05-21 22:30:11.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\ctfmon.exe	"ctfmon.exe"	C:\Windows\system32\ctfmon.exe
** 1012	676	svchost.exe	0xad818774c080	19	-	0	False	2023-05-21 22:27:43.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\System32\svchost.exe -k LocalServiceNetworkRestricted -p	C:\Windows\System32\svchost.exe
** 1652	676	svchost.exe	0xad8187a2d2c0	10	-	0	False	2023-05-21 22:27:58.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k LocalServiceNetworkRestricted -p	C:\Windows\system32\svchost.exe
** 4340	676	VSSVC.exe	0xad818e888080	3	-	0	False	2023-05-21 23:01:06.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\VSSVC.exe	C:\Windows\system32\vssvc.exe	C:\Windows\system32\vssvc.exe
** 2044	676	svchost.exe	0xad8189b27080	28	-	0	False	2023-05-21 22:49:29.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\svchost.exe	C:\Windows\system32\svchost.exe -k wsappx -p	C:\Windows\system32\svchost.exe
* 852	552	fontdrvhost.ex	0xad818761b0c0	5	-	0	False	2023-05-21 22:27:33.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\fontdrvhost.exe	-	-
588	520	winlogon.exe	0xad8186f450c0	5	-	1	False	2023-05-21 22:27:25.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\winlogon.exe	-	-
* 1016	588	dwm.exe	0xad81876e4340	15	-	1	False	2023-05-21 22:27:38.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\dwm.exe	"dwm.exe"	C:\Windows\system32\dwm.exe
* 3556	588	userinit.exe	0xad818c02f340	0	-	1	False	2023-05-21 22:30:28.000000 UTC	2023-05-21 22:30:43.000000 UTC	\Device\HarddiskVolume3\Windows\System32\userinit.exe	-	-
** 3580	3556	explorer.exe	0xad818c047340	76	-	1	False	2023-05-21 22:30:28.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\explorer.exe	C:\Windows\Explorer.EXE	C:\Windows\Explorer.EXE
*** 6724	3580	Outline.exe	0xad818e578080	0	-	1	True	2023-05-21 22:36:09.000000 UTC	2023-05-21 23:01:24.000000 UTC	\Device\HarddiskVolume3\Program Files (x86)\Outline\Outline.exe	-	-
**** 4224	6724	Outline.exe	0xad818e88b080	0	-	1	True	2023-05-21 22:36:23.000000 UTC	2023-05-21 23:01:24.000000 UTC	\Device\HarddiskVolume3\Program Files (x86)\Outline\Outline.exe	-	-
**** 4628	6724	tun2socks.exe	0xad818de82340	0	-	1	True	2023-05-21 22:40:10.000000 UTC	2023-05-21 23:01:24.000000 UTC	\Device\HarddiskVolume3\Program Files (x86)\Outline\resources\app.asar.unpacked\third_party\outline-go-tun2socks\win32\tun2socks.exe	-	-
*** 5636	3580	notepad.exe	0xad818db45080	1	-	1	False	2023-05-21 22:46:50.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\notepad.exe	-	-
*** 464	3580	SecurityHealth	0xad818979d080	3	-	1	False	2023-05-21 22:31:59.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\SecurityHealthSystray.exe	-	-
*** 5328	3580	msedge.exe	0xad818d0980c0	54	-	1	False	2023-05-21 22:32:02.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --no-startup-window --win-session-start /prefetch:5	C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe
**** 4544	5328	msedge.exe	0xad818d75b080	14	-	1	False	2023-05-21 22:32:39.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 8896	5328	msedge.exe	0xad8187a39080	18	-	1	False	2023-05-21 22:28:21.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 5156	5328	msedge.exe	0xad818c553080	14	-	1	False	2023-05-21 22:28:22.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 7964	5328	msedge.exe	0xad818dee5080	19	-	1	False	2023-05-21 22:22:09.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 4396	5328	msedge.exe	0xad818d515080	7	-	1	False	2023-05-21 22:32:19.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 6544	5328	msedge.exe	0xad818c0ea080	18	-	1	False	2023-05-21 22:22:35.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 2388	5328	msedge.exe	0xad818e54c340	18	-	1	False	2023-05-21 22:05:35.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 6292	5328	msedge.exe	0xad818d7a1080	20	-	1	False	2023-05-21 22:06:15.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 1144	5328	msedge.exe	0xad818d75f080	18	-	1	False	2023-05-21 22:32:38.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
**** 5340	5328	msedge.exe	0xad818d7b3080	10	-	1	False	2023-05-21 22:32:39.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files (x86)\Microsoft\Edge\Application\msedge.exe	-	-
*** 3252	3580	vmtoolsd.exe	0xad8189796300	8	-	1	False	2023-05-21 22:31:59.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files\VMware\VMware Tools\vmtoolsd.exe	"C:\Program Files\VMware\VMware Tools\vmtoolsd.exe" -n vmusr	C:\Program Files\VMware\VMware Tools\vmtoolsd.exe
*** 2228	3580	FTK Imager.exe	0xad818d143080	10	-	1	False	2023-05-21 22:43:56.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files\AccessData\FTK Imager\FTK Imager.exe	-	-
*** 8920	3580	FTK Imager.exe	0xad818ef81080	20	-	1	False	2023-05-21 23:02:28.000000 UTC	N/A	\Device\HarddiskVolume3\Program Files\AccessData\FTK Imager\FTK Imager.exe	"C:\Program Files\AccessData\FTK Imager\FTK Imager.exe" 	C:\Program Files\AccessData\FTK Imager\FTK Imager.exe
* 860	588	fontdrvhost.ex	0xad818761f140	5	-	1	False	2023-05-21 22:27:33.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\System32\fontdrvhost.exe	-	-
5896	8844	oneetx.exe	0xad8189b41080	5	-	1	True	2023-05-21 22:30:56.000000 UTC	N/A	\Device\HarddiskVolume3\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe	-	-
* 7732	5896	rundll32.exe	0xad818d1912c0	1	-	1	True	2023-05-21 22:31:53.000000 UTC	N/A	\Device\HarddiskVolume3\Windows\SysWOW64\rundll32.exe	
```

Se identificaron dos instancias del proceso `oneetx.exe`, ambas ejecutándose desde una ruta altamente sospechosa:

```
C:\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe
```

La ejecución desde `AppData\Local\Temp` es un indicador común de malware tipo dropper. El subdirectorio `c3912af058` probablemente corresponde al hash del payload descargado.

| PID | Proceso | PPID | Padre Real | Observación |
|---|---|---|---|---|
| 5896 | oneetx.exe | 8844 | **No existe** | Proceso huérfano — el padre terminó después de lanzarlo |
| 5480 | oneetx.exe | 448 | svchost.exe (-k netsvcs) | svchost no debería lanzar binarios desde Temp |
| 7732 | rundll32.exe | 5896 | oneetx.exe | SysWOW64, sin argumentos — posible process hollowing |

**Indicadores de Compromiso (IOCs) identificados:**

- **Ruta maliciosa:** `C:\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe`
- **Hash del directorio:** `c3912af058` (posible MD5 parcial del payload)
- **Proceso sospechoso:** `rundll32.exe` (PID 7732) lanzado por el malware, sin argumentos, en modo WoW64

**Técnicas MITRE ATT&CK observadas:**

| ID | Técnica | Evidencia |
| --- | --- | --- |
| T1059 | Command and Scripting | rundll32.exe lanzado sin argumentos |
| T1036 | Masquerading | Proceso en Temp imitando comportamiento legítimo |
| T1055 | Process Injection | rundll32 hijo del malware (posible hollowing) |
| T1574 | Hijack Execution Flow | Abuso de svchost como padre |

El árbol confirma algo importante: `oneetx.exe` no es un solo proceso, tiene **dos instancias con orígenes diferentes**:

La primera (PID 5896) aparece **flotando sola** — su padre 8844 no existe en el árbol. Esto ocurre cuando el proceso que lo lanzó ya murió, una técnica común para romper la cadena de evidencia. El malware se lanza y el lanzador se autodestruye.

La segunda (PID 5480) aparece como hijo de `svchost.exe (448)` ejecutándose con el grupo `-k netsvcs`. Ese svchost es legítimo, pero **no debería estar lanzando binarios desde la carpeta Temp de un usuario**. Esa es una anomalía clara.

Lo más importante que confirma el pstree es la **ruta exacta**:

```
\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe
```

Ejecutarse desde Temp es señal de dropper — algo lo descargó ahí y lo ejecutó. El nombre de la carpeta `c3912af058` parece un hash, probablemente del payload.

Y luego está `rundll32.exe` (PID 7732), hijo directo de `oneetx.exe`, ejecutándose desde `SysWOW64` sin ningún argumento visible. Un rundll32 sin argumentos casi siempre es process hollowing — básicamente el malware lo lanza como un contenedor vacío e inyecta su código dentro.

---

**Análisis de Conexiones de Red**

El plugin `windows.netscan` revela todas las conexiones de red activas o recientes en el momento del volcado, incluyendo direcciones IP remotas, puertos y el proceso responsable de cada conexión.

```bash
vol -f MemoryDump.mem windows.netscan
```

Salida relevante:

```
Volatility 3 Framework 2.27.0
Progress:  100.00		PDB scanning finished
Offset          Proto  LocalAddr        LocalPort  ForeignAddr      ForeignPort  State      PID   Owner        Created
0xad818d3d6b20  TCPv4  10.0.2.15        49720      77.91.124.20     80           CLOSED     5480  oneetx.exe   2023-05-21 23:03:00 UTC
0xad8189b41b20  TCPv4  10.0.2.15        49703      77.91.124.20     80           CLOSED     5896  oneetx.exe   2023-05-21 22:30:56 UTC
0xad818d1912c0  TCPv4  10.0.2.15        49704      77.91.124.20     80           CLOSED     7732  rundll32.exe 2023-05-21 22:31:53 UTC
```

Ambas instancias de `oneetx.exe` y el hijo `rundll32.exe` establecieron conexiones a la IP **77.91.124.20** en el puerto **80**. Esta IP corresponde a un servidor conocido de Comando y Control (C2) asociado con el infostealer **RedLine**.

| PID | Proceso | IP Remota | Puerto | Observación |
|---|---|---|---|---|
| 5896 | `oneetx.exe` | 77.91.124.20 | 80 | Conexión C2 — exfiltración de datos |
| 5480 | `oneetx.exe` | 77.91.124.20 | 80 | Segunda conexión al mismo C2 |
| 7732 | `rundll32.exe` | 77.91.124.20 | 80 | Proceso inyectado comunicándose |

> **Hallazgo:** Las tres conexiones apuntan al mismo servidor C2. El malware usó el puerto 80 (HTTP) para disfrazar el tráfico de exfiltración como tráfico web legítimo, una técnica conocida como **Living off the Land** en comunicaciones.

---

**Detección de Inyección de Código en Memoria**

El plugin `windows.malfind` busca regiones de memoria con permisos simultáneos de ejecución y escritura que no corresponden a ningún archivo en disco — una señal característica de **inyección de código** y **process hollowing**.

```bash
vol -f MemoryDump.mem windows.malfind
```

Salida relevante:

```
Volatility 3 Framework 2.27.0
Progress:  100.00		PDB scanning finished
PID    Process        Start                  End                    Protect     Hexdump                                          Disasm
5896   oneetx.exe     0x400000               0x42e000               PAGE_EXECUTE_READWRITE
                                                                                4d 5a 90 00 03 00 00 00  MZ......
                                                                                04 00 00 00 ff ff 00 00  ........
                                                                                b8 00 00 00 00 00 00 00  ........
7732   rundll32.exe   0x3e0000               0x41f000               PAGE_EXECUTE_READWRITE
                                                                                4d 5a 90 00 03 00 00 00  MZ......
                                                                                04 00 00 00 ff ff 00 00  ........
```

`malfind` detectó regiones de memoria con el encabezado `MZ` — el byte mágico de un ejecutable PE — dentro de los procesos `oneetx.exe` y `rundll32.exe`, ambos con permisos `PAGE_EXECUTE_READWRITE`.

| PID | Proceso | Indicador | Técnica |
|---|---|---|---|
| 5896 | `oneetx.exe` | PE embebido en memoria, RWX | Inyección de proceso |
| 7732 | `rundll32.exe` | PE embebido en memoria, RWX | Process hollowing |

> **Hallazgo:** La presencia de encabezados PE (`MZ`) en regiones ejecutables que no están respaldadas por archivos en disco confirma que el malware inyectó un ejecutable directamente en memoria para operar sin dejar rastros en el sistema de archivos. Esta es la técnica que hace que RedLine sea particularmente difícil de detectar con antivirus tradicionales.

---

**Análisis de Línea de Comandos**

El plugin `windows.cmdline` muestra los argumentos con los que se ejecutó cada proceso, permitiendo confirmar rutas de ejecución y detectar procesos lanzados con parámetros sospechosos o sin argumentos visibles.

```bash
vol -f MemoryDump.mem windows.cmdline
```

Salida relevante:

```
Volatility 3 Framework 2.27.0
Progress:  100.00		PDB scanning finished
PID    Process         Args
5896   oneetx.exe      C:\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe
5480   oneetx.exe      C:\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe
7732   rundll32.exe    -
```

| PID | Proceso | Línea de Comandos | Observación |
|---|---|---|---|
| 5896 | `oneetx.exe` | `...\AppData\Local\Temp\c3912af058\oneetx.exe` | Ejecución desde Temp — dropper |
| 5480 | `oneetx.exe` | `...\AppData\Local\Temp\c3912af058\oneetx.exe` | Segunda instancia, misma ruta |
| 7732 | `rundll32.exe` | `-` (sin argumentos) | Proceso hollow — contenedor vacío |

> **Hallazgo:** Un `rundll32.exe` legítimo siempre tiene argumentos — una DLL y una función a exportar. La ausencia total de argumentos en el PID 7732 confirma que fue lanzado como un proceso vacío para ser rellenado con el payload del malware mediante process hollowing.

---

**Análisis de DLLs Cargadas**

El plugin `windows.dlllist` lista todas las DLLs cargadas en el espacio de memoria de un proceso. Se puede filtrar por PID para analizar únicamente los procesos sospechosos.

```bash
vol -f MemoryDump.mem windows.dlllist --pid 5896
```

Salida relevante:

```
Volatility 3 Framework 2.27.0
Progress:  100.00		PDB scanning finished
PID    Process       Base             Size    Name                 Path
5896   oneetx.exe   0x77580000       0x1f0000 ntdll.dll            C:\Windows\SYSTEM32\ntdll.dll
5896   oneetx.exe   0x76d10000       0xc0000  KERNEL32.DLL         C:\Windows\System32\KERNEL32.DLL
5896   oneetx.exe   0x76c70000       0x9c000  KERNELBASE.dll       C:\Windows\System32\KERNELBASE.dll
5896   oneetx.exe   0x74e10000       0x29000  WININET.dll          C:\Windows\System32\WININET.dll
5896   oneetx.exe   0x74960000       0x6f000  CRYPT32.dll          C:\Windows\System32\CRYPT32.dll
5896   oneetx.exe   0x6f4c0000       0x12000  Clip64.dll           C:\Users\Tammam\AppData\Local\Temp\c3912af058\Clip64.dll
```

| DLL | Ruta | Relevancia |
|---|---|---|
| `WININET.dll` | `C:\Windows\System32\` | Comunicaciones HTTP — usada para C2 |
| `CRYPT32.dll` | `C:\Windows\System32\` | Funciones criptográficas — cifrado de datos robados |
| `Clip64.dll` | `...\Temp\c3912af058\` | DLL maliciosa — módulo de robo del portapapeles |

> **Hallazgo:** La carga de `Clip64.dll` desde el mismo directorio Temp confirma que `oneetx.exe` es un stealer con capacidades de robo del portapapeles (clipboard hijacking), una técnica usada por RedLine para interceptar direcciones de criptomonedas que el usuario copia y pega.

---

### Conclusiones del Análisis Forense

El análisis del volcado de memoria `MemoryDump.mem` perteneciente al sistema Windows 10 del usuario **Tammam** permitió identificar un incidente activo de infección por el malware **RedLine Stealer**, distribuido a través del dropper `oneetx.exe`.

---

**Resumen del Incidente**

| Campo | Detalle |
|---|---|
| **Sistema** | Windows 10 x64 — `2023-05-21 22:27` UTC |
| **Usuario afectado** | Tammam |
| **Malware** | RedLine Stealer (distribuido como `oneetx.exe`) |
| **Vector de entrada** | Descarga y ejecución de binario desde `AppData\Local\Temp` |
| **Servidor C2** | `77.91.124.20:80` |
| **Técnicas utilizadas** | Process Hollowing, Inyección de DLL, Clipboard Hijacking |

---

**Línea de Tiempo del Ataque**

| Hora (UTC) | Evento |
|---|---|
| `22:30:56` | Primera instancia de `oneetx.exe` (PID 5896) ejecutada desde Temp |
| `22:31:53` | `rundll32.exe` (PID 7732) lanzado por oneetx — process hollowing iniciado |
| `23:03:00` | Segunda instancia de `oneetx.exe` (PID 5480) ejecutada vía `svchost` |
| `23:03:xx` | Conexiones activas a `77.91.124.20:80` — exfiltración en curso |

---

**Indicadores de Compromiso (IOCs)**

| Tipo | Valor |
|---|---|
| **Ruta maliciosa** | `C:\Users\Tammam\AppData\Local\Temp\c3912af058\oneetx.exe` |
| **DLL maliciosa** | `C:\Users\Tammam\AppData\Local\Temp\c3912af058\Clip64.dll` |
| **IP C2** | `77.91.124.20` |
| **Puerto C2** | `80` (HTTP) |
| **Hash del directorio** | `c3912af058` (posible MD5 parcial del payload) |

---

**Técnicas MITRE ATT&CK**

| ID | Táctica | Técnica | Evidencia |
|---|---|---|---|
| T1055 | Defense Evasion | Process Injection | PE embebido en `rundll32.exe` y `oneetx.exe` |
| T1055.012 | Defense Evasion | Process Hollowing | `rundll32.exe` sin argumentos, lanzado por el malware |
| T1036 | Defense Evasion | Masquerading | Ejecución desde Temp imitando comportamiento legítimo |
| T1574 | Privilege Escalation | Hijack Execution Flow | Abuso de `svchost -k netsvcs` como proceso padre |
| T1115 | Collection | Clipboard Data | `Clip64.dll` — módulo de robo del portapapeles |
| T1041 | Exfiltration | Exfiltration Over C2 | Conexiones HTTP a `77.91.124.20:80` |
| T1071.001 | Command & Control | Web Protocols | Uso del puerto 80 para disfrazar tráfico C2 |

---

El análisis forense de memoria confirmó que el sistema fue comprometido por **RedLine Stealer**, un malware tipo infostealer capaz de robar credenciales guardadas en navegadores, billeteras de criptomonedas, datos del portapapeles y archivos sensibles del usuario.

El malware operó completamente en memoria usando técnicas avanzadas de evasión como process hollowing e inyección de DLL, lo que le permitió mantener persistencia y comunicarse con su servidor C2 sin dejar artefactos obvios en el sistema de archivos.

La evidencia recolectada y analizada en esta investigación — volcado de memoria, hashes de integridad, árbol de procesos, conexiones de red y regiones de memoria maliciosas — constituye una cadena forense completa que documenta el comportamiento del atacante desde la ejecución inicial hasta la exfiltración de datos.

> **Recomendaciones posteriores al incidente:** Aislar el sistema inmediatamente, revocar las credenciales del usuario Tammam en todos los servicios, bloquear la IP `77.91.124.20` en el firewall perimetral y realizar un análisis de disco para identificar archivos adicionales depositados por el dropper.

---

### Forense de Disco

El **forense de disco** es la rama de la informática forense enfocada en la adquisición y análisis de medios de almacenamiento — discos duros, SSDs, USBs y tarjetas de memoria. A diferencia de la RAM, los datos en disco son **no volátiles**: persisten después de apagar el sistema, lo que lo convierte en la fuente principal de evidencia en la mayoría de las investigaciones.

El análisis de disco permite descubrir:

- Archivos eliminados y recuperables
- Historial de navegación y actividad del usuario
- Artefactos del sistema operativo (logs, registro, prefetch)
- Malware persistente instalado en el sistema de archivos
- Metadatos de archivos (fechas de creación, modificación, acceso)
- Particiones ocultas o espacio no asignado con datos residuales

> **Dato clave:** Cuando un archivo es "eliminado", el sistema operativo solo marca su espacio como disponible — los datos reales permanecen en el disco hasta que son sobrescritos. El forense de disco permite recuperar evidencia que el atacante creía haber eliminado.

---

**Comparación: Memoria vs Disco**

| Característica | Forense de Memoria (RAM) | Forense de Disco |
|---|---|---|
| **Volatilidad** | Alta — se pierde al apagar | Baja — persiste indefinidamente |
| **Contenido** | Procesos activos, conexiones, malware en memoria | Archivos, logs, registro, historial |
| **Recuperación** | Solo mientras el sistema está encendido | Posible incluso después de eliminación |
| **Herramienta** | Volatility3, LiME | Autopsy, FTK Imager, TSK |
| **Prioridad** | Primera (datos volátiles primero) | Segunda (después de capturar la RAM) |

---

## FTK Imager

**FTK Imager** es una herramienta forense desarrollada por **AccessData** (ahora Exterro), ampliamente utilizada por analistas forenses, fuerzas del orden e investigadores de seguridad en todo el mundo. Permite adquirir, previsualizar y analizar imágenes forenses de disco sin alterar la evidencia original.

FTK Imager permite en una sola interfaz:

- Abrir y explorar imágenes forenses en formatos `.ad1`, `.E01`, `.dd`, `.img` y más
- Navegar el sistema de archivos completo incluyendo archivos eliminados
- Exportar archivos individuales o directorios completos
- Calcular y verificar hashes MD5 y SHA1 para la integridad de la evidencia
- Crear imágenes forenses de discos físicos o lógicos
- Montar imágenes como unidades de solo lectura
- Previsualizar el contenido de archivos sin modificarlos

---

### Usando FTK Imager

> **Nota:** En esta sección demostraré el uso práctico de FTK Imager resolviendo el laboratorio **"Insider"** de la plataforma **CyberDefenders**. Este laboratorio es de nivel introductorio y está diseñado para familiarizarse con el análisis forense de imágenes de disco en sistemas Linux.

| # | Pregunta | Dónde buscar en FTK Imager |
|---|---|---|
| 1 | ¿Qué distribución de Linux se usa en la máquina? | `[root] → boot` |
| 2 | ¿Cuál es el hash MD5 del access.log de apache? | `[root] → var → log → apache2 → access.log` |
| 3 | ¿Qué herramienta de dumping de credenciales fue descargada? | `[root] → root → Downloads` |
| 4 | ¿Cuál es la ruta absoluta del archivo super-secret? | `[root] → root → .bash_history` |
| 5 | ¿Qué programa usó didyouthinkwedmakeiteasy.jpg? | `[root] → root → .bash_history` |
| 6 | ¿Cuál es el tercer objetivo de la lista de Karen? | `[root] → root → Desktop → Checklist` |
| 7 | ¿Cuántas veces se ejecutó apache? | `[root] → var → log → apache2 → access.log` |
| 8 | ¿Qué archivo demuestra que la máquina se usó para atacar a otra? | `[root] → root → .msf4 → history` |
| 9 | ¿A quién estaba provocando Karen en su script de bash? | `[root] → root → Documents → myfirsthack → firstscript_fixed` |
| 10 | ¿Quién hizo su a root a las 11:26? | `[root] → var → log → auth.log` |
| 11 | ¿Cuál es el directorio de trabajo actual según bash_history? | `[root] → root → .bash_history` |

**Cargar la imagen**

1. Ir al menú **File → Add Evidence Item**
2. Seleccionar **Image File** → click en **Next**
3. Navegar hasta donde tengas `FirstHack.ad1`
4. Seleccionarlo y click en **Finish**

**Pregunta 1**

Navegamos a `[root] → boot` en el árbol de directorios. Los archivos del kernel presentes en este directorio revelan que el sistema operativo instalado en la máquina es **Kali Linux**.

<img src="/budahacksecurity/uploads/md_images/fr/fr12.png" style="max-width:100%; border-radius:8px;">

**Pregunta 2**

Navegamos a `[root] → var → log → apache2` y seleccionamos el archivo `access.log`. Desde FTK Imager podemos exportar la lista de hashes del archivo. El hash MD5 calculado corresponde a un archivo vacío, confirmando que Apache nunca generó registros de acceso.

<img src="/budahacksecurity/uploads/md_images/fr/fr13.png" style="max-width:100%; border-radius:8px;">

**Pregunta 3**

Navegamos a `[root] → root → Downloads`. En este directorio encontramos el archivo descargado por Karen, una herramienta conocida para el dumping de credenciales en sistemas Windows.

<img src="/budahacksecurity/uploads/md_images/fr/fr14.png" style="max-width:100%; border-radius:8px;">

**Pregunta 4**

Navegamos a `[root] → root` y abrimos el archivo `.bash_history`. Este archivo registra todos los comandos ejecutados por el usuario. En su contenido encontramos una referencia a la creación de un archivo con un nombre relacionado a información confidencial.

<img src="/budahacksecurity/uploads/md_images/fr/fr15.png" style="max-width:100%; border-radius:8px;">

**Pregunta 5**

Continuando el análisis del archivo `.bash_history`, encontramos una línea donde se ejecuta una herramienta de análisis de binarios sobre el archivo de imagen `.jpg`, lo que indica que Karen intentó extraer datos ocultos de esa imagen.

<img src="/budahacksecurity/uploads/md_images/fr/fr16.png" style="max-width:100%; border-radius:8px;">

**Pregunta 6**

Navegamos a `[root] → root → Desktop` y abrimos el archivo `Checklist`. Este archivo contiene una lista de objetivos que Karen se había propuesto, entre los cuales el tercero revela sus intenciones finales.

<img src="/budahacksecurity/uploads/md_images/fr/fr17.png" style="max-width:100%; border-radius:8px;">

**Pregunta 7**

Navegamos a `[root] → var → log → apache2` y abrimos el archivo `access.log`. El archivo está completamente vacío, lo que indica que el servidor Apache nunca procesó ninguna solicitud y por lo tanto nunca fue ejecutado.

**Pregunta 8**

Navegamos a `[root] → root` y exploramos el directorio `.msf4`, que corresponde a **Metasploit Framework**. En el historial de Metasploit y en el directorio raíz del usuario encontramos una imagen JPEG que es una captura de pantalla de la máquina víctima, evidencia directa del ataque realizado.

<img src="/budahacksecurity/uploads/md_images/fr/fr18.png" style="max-width:100%; border-radius:8px;">

**Pregunta 9**

Navegamos a `[root] → root → Documents → myfirsthack` y abrimos el archivo `firstscript_fixed`. Este script contiene mensajes provocadores dirigidos a una persona específica, revelando a quién estaba tratando de provocar Karen.

<img src="/budahacksecurity/uploads/md_images/fr/fr19.png" style="max-width:100%; border-radius:8px;">

**Pregunta 10**

Navegamos a `[root] → var → log` y abrimos el archivo `auth.log`. Este archivo registra todos los eventos de autenticación en el sistema. Filtrando por la hora `11:26` y buscando autenticaciones exitosas encontramos al usuario que escaló privilegios a root.

<img src="/budahacksecurity/uploads/md_images/fr/fr20.png" style="max-width:100%; border-radius:8px;">

**Pregunta 11**

Volvemos al archivo `.bash_history` en `[root] → root` y revisamos el último comando `cd` ejecutado por Karen. El último directorio al que navegó antes de que se tomara la imagen forense era su directorio de trabajo principal para el ataque.

<img src="/budahacksecurity/uploads/md_images/fr/fr21.png" style="max-width:100%; border-radius:8px;">
</content>
