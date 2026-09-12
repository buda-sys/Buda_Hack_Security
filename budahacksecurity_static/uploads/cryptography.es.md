La criptografía es la disciplina que permite transformar información inteligible (texto plano) en un formato incomprensible (texto cifrado) mediante procesos matemáticos. Su propósito fundamental es garantizar que la información solo pueda ser recuperada y leída por quienes posean el mecanismo de descifrado o la clave correspondiente.

**Historia del Cifrado**

#### Cifrado César

Lejos de ser una disciplina moderna, la criptografía tiene sus raíces en la antigüedad, donde civilizaciones clásicas emplearon métodos como el Cifrado César —basado en el desplazamiento de caracteres— para proteger comunicaciones militares y diplomáticas sensibles. A lo largo de los siglos, esta práctica ha evolucionado desde técnicas manuales y mecánicas hasta los sofisticados algoritmos digitales actuales, como AES, que son fundamentales para la infraestructura global de internet.

Este método se basa en el principio de sustitución, donde cada unidad del texto original (generalmente letras) es reemplazada por otra unidad siguiendo un patrón fijo. El ejemplo más común de este tipo es el **Cifrado por Desplazamiento**.

**Cómo Funciona**

Consiste en sustituir cada letra del mensaje original por otra letra que se encuentra un número fijo de posiciones adelante en el alfabeto. Este número fijo se conoce como la **clave** o **valor de desplazamiento**.

**Ejemplo Práctico: Desplazamiento de 2 posiciones (k=2)**

Si aplicamos un desplazamiento de 2 a la palabra "apple", el proceso sería el siguiente:

- a → c (a, b, c)
- p → r (p, q, r)
- p → r (p, q, r)
- l → n (l, m, n)
- e → g (e, f, g)

Resultado: La palabra "apple" se convierte en el texto cifrado **"crrng"**.

**El Proceso de Descifrado**

Para recuperar el mensaje original, es esencial conocer el valor de desplazamiento (n) y el tamaño del alfabeto utilizado. El descifrado es simplemente la operación inversa del cifrado.

**Fundamento Matemático**

El sistema se basa en la aritmética modular. Las fórmulas estándar son:

- **Cifrado:**$$E_n(x) = (x + n) \pmod{26}$$
- **Descifrado:**$$D_n(x) = (x - n) \pmod{26}$$
Donde x representa el índice de la letra en el alfabeto (0–25) y n es la clave de desplazamiento.

**Ejemplo Práctico: Revirtiendo "crrng"**

Si recibimos el texto cifrado "crrng" y sabemos que el desplazamiento original fue n = 2, aplicamos un retroceso de dos posiciones a cada carácter:

1. c → a (retrocediendo: b, a)
2. r → p (retrocediendo: q, p)
3. r → p (retrocediendo: q, p)
4. n → l (retrocediendo: m, l)
5. g → e (retrocediendo: f, e)

Resultado: El mensaje original recuperado es **"apple"**.


#### **Cifrado Atbash**

Atbash es un cifrado de sustitución monoalfabética que se originó en la antigüedad, utilizado principalmente por escribas hebreos. Es conocido por aparecer en textos religiosos como el Libro de Jeremías.

**Cómo Funciona**

A diferencia del Cifrado César, donde el desplazamiento puede variar, Atbash tiene una clave fija. El proceso consiste en invertir el alfabeto de manera que la primera letra sea reemplazada por la última, la segunda por la penúltima, y así sucesivamente.

Mapeo del alfabeto (A–Z):

- A ↔ Z
- B ↔ Y
- C ↔ X
- ...y así sucesivamente hasta llegar al centro del alfabeto.

**Ejemplo Práctico**

Si queremos cifrar la palabra "HOLA" usando un alfabeto de 26 letras:

1. H se convierte en S
2. O se convierte en L
3. L se convierte en O
4. A se convierte en Z

Resultado: El texto cifrado de "HOLA" es **"SLOZ"**.

#### **Cifrado Vigenère**

El cifrado Vigenère representa una evolución crítica en la historia de la criptografía. A diferencia de los métodos monoalfabéticos (como César o Atbash), este es un sistema polialfabético, lo que significa que el método de cifrado cambia dinámicamente para cada letra del mensaje en función de una palabra clave.

**1. El Cuadro de Vigenère**

Para implementar este cifrado manualmente, se utiliza una matriz de 26×26. Aunque los índices numéricos en programación van de 0 a 25, la tabla contiene las 26 letras del alfabeto estándar (A–Z) para garantizar que el sistema sea cíclico y completo.

<img src="/budahacksecurity/uploads/md_images/cry/crypto.png" style="max-width:100%; border-radius:8px;">

**2. Metodología de Cifrado**

Para cifrar un mensaje, se requiere una clave que se repite hasta igualar la longitud del texto original. El proceso sigue estos pasos:

1. **Alineación:** La clave se coloca debajo del mensaje original.
2. **Ubicación:** La letra del mensaje se busca en la fila horizontal superior y la letra de la clave en la columna vertical izquierda.
3. **Intersección:** El carácter resultante es el punto donde ambos ejes se encuentran en la tabla.

**Ejemplo Técnico:**

- Mensaje: `ATAQUE`
- Clave: `LEON` (se convierte en `LEONLE`)
- Resultado: `LXOFQI`

**3. Fundamento Matemático (Estándar de Sistemas)**

En ciberseguridad, este proceso se automatiza mediante aritmética modular. La fórmula utiliza módulo 26 para garantizar que, si el resultado de la suma supera la posición 25 (Z), el conteo se reinicie automáticamente desde A (0).

- Fórmula de cifrado: E_i = (P_i + K_i) mod 26
- Fórmula de descifrado: D_i = (C_i − K_i) mod 26

El cifrado Vigenère fue considerado irrompible durante siglos porque anula el análisis de frecuencia simple; sin embargo, su seguridad depende completamente de la longitud y aleatoriedad de la clave utilizada.


#### **Cifrado Rail Fence (Cifrado de Valla)**

Este es el método de transposición más conocido. A diferencia de los cifrados de sustitución, este algoritmo no reemplaza caracteres — en su lugar, reordena su posición siguiendo un patrón de "zigzag" o "valla".

**1. Mecanismo de Cifrado (Rail Fence de 2 rieles)**

Para cifrar, el mensaje se escribe en filas diagonales, alternando hacia arriba y hacia abajo. En el caso más simple (2 rieles), las letras se distribuyen alternando posiciones:

Mensaje: `VULNERABILITY EXPLOIT` (sin espacios: `VULNERABILITYEXPLOIT`)

Distribución:

```
Rail 1: V   L   E   A   I   I   Y   X   L   I
Rail 2:   U   N   R   B   L   T   E   P   O   T
```

Resultado (Texto cifrado): El mensaje cifrado se obtiene leyendo primero el riel completo, y luego el segundo: `VLEAIYXLIIUNRBLTEOT`

**2. Proceso de Descifrado**

Para recuperar el texto original, se debe conocer el número de rieles (en este caso, 2).

1. Dividir el texto cifrado por la mitad (ya que hay 2 rieles).
2. Escribir la primera mitad en el riel superior y la segunda mitad en el riel inferior.
3. Leer en orden zigzag (arriba → abajo → arriba) para reconstruir el mensaje original.

**Debilidad:** El cifrado Rail Fence es extremadamente vulnerable al criptoanálisis. Un atacante simplemente puede probar diferentes números de rieles hasta que la salida se vuelva legible. Además, dado que las letras nunca se sustituyen, un análisis de frecuencia básico revelará que las letras más comunes del idioma (como 'e' o 'a') aparecen exactamente en la misma proporción que en el texto plano — sin ofrecer ningún tipo de ocultamiento estadístico.

### Criptografía Moderna

En la era digital actual, los cifrados clásicos como César o Atbash han sido reemplazados, en el contexto de la seguridad real, por algoritmos basados en problemas matemáticos computacionalmente difíciles. Este cambio de paradigma refleja el **Principio de Kerckhoffs** (1883): la seguridad de un sistema criptográfico no debe depender del secreto de cómo funciona el algoritmo — el cual se asume público y conocido por todos — sino únicamente de la fortaleza y confidencialidad de la clave utilizada.

### Cifrado Simétrico (Clave Privada)

El cifrado simétrico, también conocido como cifrado de **clave única**, es el método más directo de protección de datos. En este esquema, tanto el emisor como el receptor deben poseer la **misma clave secreta** para cifrar y descifrar la información.

### Algoritmos de Cifrado Simétrico

Los siguientes algoritmos de bloque y de flujo son los más utilizados en la industria, clasificados según su estructura y su estado de seguridad actual:

#### 1. Cifrados de Bloque

Estos algoritmos procesan los datos en grupos de bits de tamaño fijo (bloques).

**DES (Data Encryption Standard):** Fue el estándar federal de EE. UU. desde 1977. Utiliza bloques de 64 bits y una clave de solo 56 bits. **Estado actual:** Obsoleto e inseguro. Debido a su corta longitud de clave, puede romperse por fuerza bruta en cuestión de horas usando hardware moderno. NIST retiró formalmente su aprobación en 2005.

**3DES (Triple DES):** Diseñado para extender la vida útil de DES aplicando el algoritmo tres veces de forma sucesiva a cada bloque de datos, aumentando el tamaño efectivo de la clave a 168 bits. **Estado actual:** Retirado. NIST lo declaró obsoleto en 2018 y prohibió su uso para cifrado en aplicaciones nuevas a partir del 31 de diciembre de 2023. Solo se permite para descifrar datos heredados. Su tamaño de bloque de 64 bits lo hacía vulnerable al ataque Sweet32, lo que aceleró su retiro.

**AES (Advanced Encryption Standard):** El algoritmo Rijndael, desarrollado por los criptógrafos belgas Joan Daemen y Vincent Rijmen, fue seleccionado por NIST en octubre de 2000 y publicado como estándar oficial (FIPS 197) en diciembre de 2001, tras una competencia internacional. Utiliza bloques de 128 bits y admite claves de 128, 192 y 256 bits. **Estado actual:** Extremadamente seguro y eficiente. Es el motor que protege desde redes Wi-Fi hasta transacciones bancarias e información clasificada del gobierno de EE. UU.

**Blowfish:** Diseñado en 1993 por Bruce Schneier como una alternativa rápida y libre de regalías frente a otros algoritmos. Utiliza bloques de 64 bits y claves de longitud variable (de 32 a 448 bits). **Estado actual:** No recomendado para aplicaciones nuevas. Su tamaño de bloque de 64 bits lo hace vulnerable al ataque Sweet32 (demostrado en 2016), que permite recuperar el texto plano cuando se cifran grandes volúmenes de datos bajo la misma clave. El propio Schneier recomienda migrar a su sucesor, **Twofish**, que utiliza bloques de 128 bits y ofrece mayor robustez.

#### 2. Cifrados de Flujo

Estos algoritmos cifran los datos bit por bit, lo que los hace ideales para transmisiones en tiempo real donde no se conoce de antemano el tamaño final del mensaje.

**RC4 (Rivest Cipher 4):** Fue el cifrado de flujo más utilizado en el mundo debido a su notable velocidad y simplicidad. Fue la base de protocolos como WEP (Wi-Fi) y versiones antiguas de SSL/TLS. **Estado actual:** Inseguro y prohibido en los estándares modernos. Se han descubierto múltiples vulnerabilidades estadísticas en su flujo de claves (keystream). El IETF formalizó su prohibición en todas las versiones del protocolo TLS mediante el RFC 7465 (febrero de 2015).

|**Algoritmo**|**Tipo**|**Tamaño de Bloque**|**Seguridad Actual**|
|---|---|---|---|
|**DES**|Bloque|64 bits|**Ninguna** (Obsoleta desde 2005)|
|**3DES**|Bloque|64 bits|**Ninguna** (Prohibida desde 2024)|
|**AES**|Bloque|128 bits|**Muy Alta** (Estándar global)|
|**Blowfish**|Bloque|64 bits|**Baja** (Vulnerable a Sweet32)|
|**RC4**|Flujo|N/D (bit por bit)|**Ninguna** (Prohibida por RFC 7465)|

### Cifrado de Clave Pública (Asimétrico)

El cifrado asimétrico surge para resolver el problema fundamental del cifrado simétrico: la distribución segura de la clave. Cabe destacar que el cifrado simétrico es significativamente más rápido que el asimétrico — AES puede cifrar a velocidades de gigabits por segundo, mientras que RSA opera en el rango de kilobits por segundo — pero requiere que ambas partes compartan la misma clave secreta de antemano, lo cual representa un riesgo de seguridad.

En cualquier sistema de cifrado de clave pública, se utilizan dos **claves matemáticamente vinculadas**: la **clave pública**, que puede distribuirse libremente y se utiliza para cifrar un mensaje, y la **clave privada**, que permanece exclusivamente en posesión del destinatario y se utiliza para descifrarlo.

**El Ejemplo de Alice y Bob**

Para ilustrar cómo funciona esto, usemos el clásico ejemplo de Alice y Bob. Supongamos que Alice quiere enviar un mensaje a Bob, pero solo quiere que Bob pueda leerlo. Alice utilizará la **clave pública de Bob** para cifrar el mensaje. Una vez cifrado, ese mensaje solo podrá ser descifrado por quien posea la **clave privada de Bob** — es decir, únicamente Bob.

<img src="/budahacksecurity/uploads/md_images/cry/crypto2.png" style="max-width:100%; border-radius:8px;">

La ventaja fundamental frente al cifrado simétrico es clara: en este esquema, Alice no necesita coordinar un encuentro previo con Bob ni enviarle ninguna clave secreta a través de un canal seguro. No importa quién intercepte la clave pública de Bob, porque esa clave solo es capaz de cifrar — nunca de descifrar. Solo Bob, con su clave privada, puede acceder al contenido del mensaje.

#### RSA (Rivest–Shamir–Adleman)

RSA es uno de los algoritmos de clave pública más importantes y utilizados del mundo, descrito públicamente por primera vez en 1977 por Ron Rivest, Adi Shamir y Leonard Adleman. Su seguridad se fundamenta en la dificultad computacional de **factorizar el producto de dos números primos muy grandes**: multiplicar dos primos enormes para obtener un número _n_ es fácil, pero revertir ese proceso es computacionalmente inviable. Toda la robustez del algoritmo descansa en esta asimetría matemática.

### Firmas Digitales y No Repudio

A diferencia del cifrado convencional, cuyo objetivo principal es la confidencialidad, las firmas digitales se utilizan para garantizar la **autenticidad**, la **integridad** y el **no repudio** de la información. Es importante señalar que las firmas digitales, por sí solas, **no cifran el contenido del mensaje** ni proporcionan confidencialidad — el mensaje viaja en texto plano. Su propósito es demostrar de forma irrefutable la identidad del emisor y que el contenido no ha sido alterado.

#### 1. El Proceso: Lógica Inversa de la Criptografía Asimétrica

Las firmas digitales operan mediante una lógica que invierte el uso estándar de las claves asimétricas:

**Firma:** El emisor aplica una función hash a su mensaje, produciendo una "huella digital" de tamaño fijo. Luego **firma ese hash con su clave privada** (que solo él posee) utilizando un algoritmo de firma digital. El resultado es la firma digital.

**Verificación:** El destinatario utiliza la **clave pública del emisor** para verificar la firma. Si la verificación es exitosa y el hash resultante coincide con el hash del mensaje recibido, queda matemáticamente confirmado que el mensaje solo pudo haber sido firmado por el poseedor de la clave privada correspondiente.

#### 2. Ejemplo Práctico: Bob y Alice

Supongamos que Bob desea enviar un mensaje firmado a Alice:

1. Bob genera un **hash** de su mensaje (la "huella digital" del contenido).
2. Bob **firma ese hash** utilizando su propia clave privada. El resultado es su **Firma Digital**.
3. Bob envía el mensaje en texto plano junto con la firma a Alice.
4. Alice recibe el paquete y utiliza la **clave pública de Bob** para verificar la firma.
5. Si la verificación es exitosa y el hash resultante coincide con el mensaje recibido, Alice tiene la certeza absoluta de que el emisor es efectivamente Bob y de que el mensaje no fue alterado (**integridad**).

#### 3. Beneficios Clave en Ciberseguridad

**Autenticidad:** Confirma la identidad del emisor, ya que solo el poseedor de la clave privada pudo haber generado esa firma.

**Integridad:** Garantiza que el contenido no ha sido modificado desde que fue firmado, ya que cualquier cambio alteraría el hash y provocaría que la verificación fallara.

**No Repudio:** El emisor no puede negar haber enviado el mensaje, ya que solo su clave privada pudo haber generado esa firma única. Esta evidencia puede presentarse ante terceros.


### Funciones Hash: La Huella Digital de los Datos

Una función hash es un algoritmo matemático que transforma cualquier bloque de datos en una cadena de caracteres de longitud fija llamada **valor hash** o **digest**. A diferencia del cifrado, el hashing no está diseñado para ser "descifrado" — es una **operación unidireccional** cuyo propósito es verificar la integridad de los datos.

#### Propiedades Fundamentales de las Funciones Hash

**1. Unidireccionalidad:** Es computacionalmente inviable reconstruir los datos originales a partir del valor hash resultante. Esta irreversibilidad es la base de su seguridad.

**2. Salida de Longitud Fija:** Sin importar si la entrada es una sola letra o un disco duro de 2 TB, el hash siempre produce una salida del mismo tamaño. Por ejemplo, SHA-256 siempre genera exactamente 256 bits.

**3. Resistencia a Colisiones:** Un algoritmo robusto debe garantizar que dos entradas diferentes nunca produzcan el mismo hash. Cuando esto ocurre, se denomina **colisión** y compromete la seguridad del algoritmo, permitiendo potencialmente que un archivo malicioso suplante a uno legítimo sin ser detectado.


#### Casos de Uso en Ciberseguridad

##### A. Gestión de Contraseñas en Windows (SAM)

Windows no almacena las contraseñas en texto plano. En su lugar, aplica un proceso de comparación de hashes:

1. Al crear tu cuenta, Windows genera un hash de tu contraseña y lo almacena en el archivo **SAM** (_Security Accounts Manager_).
2. Al iniciar sesión, Windows toma la clave que escribes, genera su hash en tiempo real y lo compara con el almacenado en el SAM.
3. Si los hashes coinciden, se concede el acceso.

De esta manera, incluso si un atacante obtiene el archivo SAM, no consigue las contraseñas directamente — aunque sí obtiene los hashes, los cuales pueden ser objetivo de ataques de fuerza bruta o de rainbow tables.

##### B. Informática Forense e Integridad

En el análisis forense digital, el hashing garantiza la **cadena de custodia**. Se genera un hash del disco original (evidencia) al inicio del análisis y otro al final. Si tan solo un bit fue modificado durante el proceso, los hashes no coincidirán — lo cual demuestra que la evidencia fue alterada, algo que podría invalidarla en un proceso legal.


#### Algoritmos Comunes

**MD5 (Message Digest 5):** Produce un hash de 128 bits. Diseñado por Ronald Rivest en 1991. **Estado actual: Obsoleto e inseguro.** Desde 2007 es posible generar colisiones de MD5 en segundos con hardware estándar. NIST prohíbe su uso en aplicaciones de seguridad modernas.

**SHA (Secure Hash Algorithm):**

- **SHA-1:** Produce un hash de 160 bits. Desarrollado por la NSA y estandarizado por NIST en 1995. **Estado actual: Roto.** NIST lo declaró obsoleto oficialmente en 2011 y prohibió su uso para firmas digitales en 2013. En 2017, Google y CWI Amsterdam demostraron la primera colisión práctica mediante el ataque _SHAttered_, dejándolo completamente roto.
- **SHA-2:** Familia que incluye SHA-256 (256 bits) y SHA-512 (512 bits). **Este es el estándar actual de la industria**, utilizado en certificados SSL/TLS, firmas digitales y la minería de Bitcoin.
- **SHA-3:** La versión más reciente, basada en una arquitectura interna radicalmente diferente llamada **Keccak**, diseñada para resistir futuros métodos de ataque, incluyendo los basados en computación cuántica.


#### Hashing en Windows: De LM a NTLM

**LM (LAN Manager):** El hash más antiguo de Windows, heredado del sistema OS/2 de los años 80. Sus debilidades son estructurales: divide la contraseña en dos bloques de 7 caracteres, los convierte a mayúsculas (eliminando la distinción entre mayúsculas y minúsculas) y aplica DES a cada bloque por separado. Esto lo hace trivialmente vulnerable a ataques de rainbow tables. Windows Vista y versiones posteriores lo deshabilitaron por defecto.

**NT Hash (almacenado mediante NTLM):** Reemplazó a LM. El hash NT aplica el algoritmo **MD4** a la contraseña completa codificada en UTF-16, respetando mayúsculas y minúsculas, lo que lo hace significativamente más robusto. Sin embargo, no utiliza salting, lo que lo deja vulnerable a ataques Pass-the-Hash.

**NTLMv2:** La versión más segura del protocolo de autenticación local de Windows. Utiliza **HMAC-MD5** con datos aleatorios adicionales (tanto del cliente como del servidor), aumentando sustancialmente la resistencia a ataques de repetición (replay) y de fuerza bruta. Sin embargo, para entornos modernos, **Kerberos** es el protocolo recomendado por NIST por encima de NTLM.


#### **Rainbow Tables: El Ataque de Precomputación**

Debido a que las funciones hash son, por definición, irreversibles, los atacantes han desarrollado métodos para "revertirlas" sin romper el algoritmo subyacente. El método más eficiente es el uso de Rainbow Tables.

**1. ¿Cómo Funciona el Ataque?**

A diferencia de un ataque de fuerza bruta (que prueba combinaciones una por una en tiempo real), una Rainbow Table es una estructura de datos precomputada que contiene cadenas de hashes y contraseñas para millones de valores posibles. Internamente, estas cadenas almacenan solo sus puntos de inicio y fin para ahorrar espacio de almacenamiento, utilizando funciones de reducción que se alternan con funciones hash.

- **El Proceso:** Una vez que un atacante obtiene un hash (por ejemplo, del archivo SAM de Windows), simplemente lo busca en su tabla. Si se encuentra una coincidencia, la contraseña en texto plano se revela casi instantáneamente.
- **Ventaja:** Esto es mucho más rápido que la fuerza bruta porque el trabajo computacional pesado se realizó de antemano al construir la tabla.

**2. El "Talón de Aquiles": El Salting de Contraseñas**

La defensa estándar contra las rainbow tables es el salting — agregar una cadena aleatoria de bits a la contraseña antes de aplicarle el hash.

- **Sin Salt:** Si dos usuarios comparten la contraseña `pass123`, sus hashes serán idénticos. Un atacante solo necesita una entrada en su tabla para comprometer ambas cuentas.
- **Con Salt:** El sistema agrega datos aleatorios únicos para cada usuario (por ejemplo, `pass123 + fgn` y `pass123 + jnf`).
    - **Resultado:** Aunque la contraseña sea la misma, los hashes resultantes serán completamente diferentes.
    - **Impacto:** Esto invalida las rainbow tables precomputadas, ya que el atacante necesitaría generar una nueva tabla para cada valor de salt posible — algo matemáticamente inviable dado el espacio de almacenamiento requerido.

**3. Herramientas de Auditoría y Ataque**

Existen varias herramientas especializadas en el campo de la seguridad para extraer y procesar datos de contraseñas:

- **PWDump:** Una familia de utilidades de Windows capaces de extraer hashes LM y NTLM de las cuentas de usuario almacenadas en el archivo SAM de Windows.
- **RainbowCrack:** Una herramienta diseñada para generar rainbow tables y utilizarlas para realizar búsquedas de hashes a gran escala, basada en el principio de compromiso tiempo-memoria (time-memory tradeoff).
- **Ophcrack:** Un cracker de contraseñas basado en rainbow tables capaz de recuperar el 99.9% de las contraseñas alfanuméricas en segundos. Incluye tablas gratuitas para Windows XP y Vista y es altamente efectivo contra contraseñas sin salt.


#### **Crackers de Contraseñas**

Así como existen herramientas para extraer hashes de contraseñas (como las mencionadas anteriormente), también existen herramientas que nos permiten recuperar las contraseñas en texto plano a partir de esos hashes. Entre las más conocidas están `Cain and Abel`, `John The Ripper` y `Hashcat`.

Por ejemplo, supongamos que tenemos una lista de hashes sin salt que queremos crackear:

<img src="/budahacksecurity/uploads/md_images/cry/crypto3.png" style="max-width:100%; border-radius:8px;">

Podemos usar John The Ripper con una wordlist para crackearlos:

<img src="/budahacksecurity/uploads/md_images/cry/crypto4.png" style="max-width:100%; border-radius:8px;">

Las contraseñas en texto plano se recuperan casi instantáneamente.

Cuando se trata de contraseñas con salt, la probabilidad de crackearlas depende de tres factores: la fortaleza de la contraseña, el poder de cómputo disponible para el atacante, y si el diccionario o la rainbow table contiene la contraseña objetivo.

Como ejemplo práctico, supongamos que obtenemos acceso a un usuario de bajos privilegios en un sistema Linux donde existe una regla de `sudo` mal configurada que permite a ese usuario ejecutar `cat` como root. Esto otorga acceso de lectura a archivos restringidos, incluyendo `/etc/shadow`, que almacena los hashes de contraseñas de todos los usuarios del sistema.

<img src="/budahacksecurity/uploads/md_images/cry/crypto5.png" style="max-width:100%; border-radius:8px;">

Para crackear estas contraseñas offline en nuestra máquina de ataque, utilizamos la utilidad `unshadow`, que forma parte de la suite John The Ripper. Esta herramienta combina `/etc/passwd` con `/etc/shadow` para producir un archivo en un formato que JTR pueda procesar:

```
unshadow /etc/passwd shadow_crack.txt > hash_shadow.txt
```

```
┌──(root㉿kali)-[/home/kali/Desktop]
└─# cat shadow_crack.txt | grep '\$y\$'

kali:$y$j9T$SCuwA6IztrNqUrsws1QOU/$ThaXdDtWsHir6Z9LejK87lrYza5kZFdAlAmSaQjRKb3:20425:0:99999:7:::
user1:$y$j9T$TVJAhE4.a0W3YMyLoCr/..$XPikNRi0Mn2VoQKcHzkpLnerqE8h1ESyjmpeTI3ElM6:20581:0:99999:7:::
user2:$y$j9T$R4wvonYC7WIKqtF9vWJcC.$7zSHmmVm3muPCnnXPX89mwt5iAvg0g0tIQlD6tP3Ie4:20581:0:99999:7:::
user3:$y$j9T$z8b1EARYBUjKZHkZJkZvl1$Y2BlbE//0zc6Ru/ak002EnpQAx/mps7IK6WU6wFIOu/:20581:0:99999:7:::
```

Examinando el archivo de salida, podemos ver la estructura de cada hash. Por ejemplo, el hash de `user3` comienza con `$y$`, lo cual identifica el algoritmo de hashing como **yescrypt** — el esquema de hashing de contraseñas por defecto en distribuciones Linux modernas como Kali Linux, Debian 11 y Ubuntu 22.04. Después del identificador del algoritmo se encuentra el salt aleatorio (`$j9T$`), y luego el hash de la contraseña en sí.

<img src="/budahacksecurity/uploads/md_images/cry/crypto6.png" style="max-width:100%; border-radius:8px;">

Como se observa en la salida, JTR logró crackear exitosamente las contraseñas de **user1**, **user3** y **kali**, pero no la de **user2**. La razón es sencilla: las contraseñas de user1, user3 y kali eran débiles y predecibles, mientras que la contraseña de user2 (`M7$vQ!2zL#9rP@4x`) es fuerte y cumple con todos los criterios de seguridad:

- 16 caracteres de longitud
- Genuinamente aleatoria
- Diversos tipos de caracteres (letras, números, símbolos)
- Sin patrones reconocibles
- No se encuentra en ningún diccionario
- Combinación de mayúsculas, minúsculas, dígitos y símbolos
- Sin palabras comunes


####  **Esteganografía: El Arte de la Ocultación**

La esteganografía es la técnica de ocultar información secreta dentro de un archivo portador (como una imagen, video, archivo de audio o texto) de tal manera que la propia existencia del mensaje pase desapercibida. A diferencia del cifrado, donde el mensaje es visible pero ilegible, en la esteganografía el mensaje es completamente invisible.

**1. Antecedentes Históricos**

Esta técnica está lejos de ser moderna. Sus orígenes se remontan a la antigüedad:

- **Antigua Grecia:** Se afeitaba la cabeza de un esclavo, se tatuaba el mensaje en el cuero cabelludo, y se enviaba al esclavo una vez que el cabello volvía a crecer para ocultarlo.
- **Tintas Invisibles:** Ampliamente utilizadas durante ambas Guerras Mundiales para escribir mensajes que solo se volvían visibles al exponerlos al calor o a químicos específicos.

**2. Esteganografía Digital y el Método LSB**

Una de las técnicas más comunes en archivos digitales hoy en día es la modificación del Bit Menos Significativo (LSB, por sus siglas en inglés).

- **Cómo funciona:** Las imágenes digitales están compuestas por píxeles, y cada píxel está definido por valores de color (RGB). Cada valor es un byte de 8 bits.
- **El Proceso:** Se altera el último bit de cada byte de color para incrustar los bits del mensaje secreto.
- **El Resultado:** Dado que el LSB es el que menos contribuye al valor de color final, el cambio es imperceptible al ojo humano. La imagen se ve exactamente igual, pero contiene datos ocultos.

**3. Tipos de Portadores**

- **Imágenes:** Los formatos sin pérdida como BMP o PNG son ideales para la esteganografía.
- **Audio:** Los datos se ocultan en frecuencias fuera del rango de audición humana.
- **Video:** Muy efectivo debido al gran volumen de datos disponibles para la ocultación.
- **Protocolos de Red:** Los datos pueden ocultarse dentro de los campos de encabezado de los paquetes TCP/IP.

**4. Esteganálisis**

La contraparte de la esteganografía, el esteganálisis, tiene como objetivo detectar si un archivo contiene información oculta.

- **Detección:** Se realiza mediante análisis estadístico que busca anomalías en los patrones de bits de un archivo.
- **Herramientas Comunes:** StegExpose, StegSolve, y comandos de inspección de metadatos.

**5. Ejemplo Práctico con Steghide**

Supongamos que queremos enviar un mensaje oculto dentro de una imagen. Para este ejemplo, usaremos `steghide`, una herramienta que incrusta un archivo secreto dentro de una imagen portadora (JPEG o BMP) sin alterar su apariencia visual.

A diferencia de la sustitución LSB básica, steghide utiliza un **enfoque basado en teoría de grafos**: encuentra pares de posiciones de píxeles cuyos valores pueden intercambiarse para incrustar los datos secretos, manteniendo inalteradas las propiedades estadísticas generales de la imagen — lo cual dificulta considerablemente su detección.

Además, steghide **cifra** el contenido oculto antes de incrustarlo, utilizando por defecto **Rijndael-128 (AES) en modo CBC** — el estándar de cifrado simétrico más utilizado del mundo. Esto proporciona una doble capa de seguridad: incluso si alguien detecta que la imagen contiene datos ocultos, no podrá leerlos sin la passphrase correcta.

Para incrustar el archivo:

```bash
steghide embed -cf hack.jpeg -ef secret.txt
```

<img src="/budahacksecurity/uploads/md_images/cry/crypto7.png" style="max-width:100%; border-radius:8px;">

La herramienta solicita una passphrase para proteger el contenido incrustado. Para verificar que la incrustación fue exitosa:


```bash
steghide info hack.jpeg
```
<img src="/budahacksecurity/uploads/md_images/cry/crypto8.png" style="max-width:100%; border-radius:8px;">

La salida confirma que `secret.txt` fue incrustado exitosamente, cifrado con `rijndael-128, cbc`, y comprimido. Cabe destacar que, aunque la imagen se ve visualmente idéntica, el hash del archivo cambia porque su estructura interna de bytes fue modificada durante el proceso de incrustación.

#### **Conclusión**

La criptografía es un pilar fundamental en todas las ramas de la ciberseguridad. No es necesario ser un experto para ser un ciudadano digital responsable, pero entender qué es y cómo funciona es esencial — porque subyace en prácticamente todo lo que hacemos en el mundo digital: desde el almacenamiento seguro de contraseñas mediante funciones hash, hasta la verificación de integridad de archivos, el cracking de credenciales con contraseñas débiles, y técnicas avanzadas como la esteganografía.

Si los datos son nuestra identidad en el mundo digital, la criptografía es el sistema que la protege — así como una cédula de identidad verifica y respalda la identidad de una persona en el mundo físico, los mecanismos criptográficos verifican y protegen la integridad y confidencialidad de los datos en el mundo digital. Ignorar estos conceptos no hace que desaparezcan; simplemente nos deja vulnerables ante quienes los entienden y los explotan.