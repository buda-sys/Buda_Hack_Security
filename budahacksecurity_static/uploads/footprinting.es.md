## Laboratorio de Footprinting – Fácil

***La empresa `Inlanefreight Ltd` nos ha encargado realizar pruebas sobre tres servidores diferentes dentro de su red interna. La empresa utiliza una variedad de servicios, y el departamento de seguridad informática consideró necesario realizar un test de penetración para comprender mejor su estrategia de seguridad general.***

***El primer servidor es un servidor DNS interno que debe ser investigado. En particular, nuestro cliente quiere saber qué información podemos obtener de estos servicios y cómo esta información podría utilizarse en contra de su infraestructura. Nuestro objetivo es recopilar la mayor cantidad de información posible sobre el servidor e identificar formas de utilizarla contra la empresa. Sin embargo, nuestro cliente ha dejado claro que está prohibido atacar agresivamente los servicios mediante exploits, ya que estos sistemas están en producción.***

***Además, nuestros compañeros de equipo descubrieron las siguientes credenciales `ceil:qwer1234` y notaron que algunos empleados de la empresa estaban discutiendo claves [[SSH]] en un foro.***

***Los administradores han almacenado un archivo `flag.txt` en este servidor para monitorear nuestro progreso y medir el éxito. Enumera completamente el objetivo y envía el contenido de este archivo como prueba.***

---

Comenzamos con un **escaneo de puertos** para identificar qué servicios están expuestos en el sistema. Esta información es crítica para detectar posibles vectores de ataque y determinar qué tecnologías o protocolos podrían ser vulnerables o explotables.

```bash
nmap -p- --open -n -Pn --min-rate 5000 -sS --disable-arp -vvv 10.129.103.207
```

<img src="/budahacksecurity/uploads/md_images/footprinting/f1.png" style="max-width:100%; border-radius:8px;">


---

Una vez completado el escaneo de puertos con éxito, se identificaron tres puertos abiertos:
**22 (SSH), 21 (FTP) y 53 (DNS)**. Cada uno corresponde a servicios comunes que pueden representar posibles vectores de ataque.

En este caso, el enfoque se centró en el **servicio FTP**, ya que el cliente proporcionó credenciales válidas. Analizamos los puertos **21 y 2121**, ambos asociados a servicios FTP.

<img src="/budahacksecurity/uploads/md_images/footprinting/f2.png" style="max-width:100%; border-radius:8px;">


---

Después de obtener la clave SSH del servidor FTP, asignamos los permisos adecuados para su uso. Se utilizó el siguiente comando:

```bash
chmod 600 id_rsa
```

En Linux, los permisos `600` significan que **solo el propietario del archivo puede leerlo y escribirlo**, y **ningún otro usuario tiene acceso**.

Con los permisos correctos establecidos, procedimos a conectarnos al **servicio SSH (puerto 22)** utilizando las credenciales adecuadas:

```bash
ssh -i id_rsa ceil@<ip_address>
```

Esto nos permitió establecer una sesión SSH y acceder al servidor de forma segura.

<img src="/budahacksecurity/uploads/md_images/footprinting/f3.png" style="max-width:100%; border-radius:8px;">


---

Una vez obtenido el acceso al sistema vía SSH, comenzamos a buscar el archivo **flag.txt**, el cual era requerido por el cliente como parte de los objetivos del laboratorio.

---

## Laboratorio de Footprinting – Medio

---

El segundo servidor es accesible para todos los usuarios dentro de la red interna. Durante las conversaciones con nuestro cliente, señalamos que este tipo de servidores suelen ser objetivos prioritarios para los atacantes y deberían incluirse dentro del alcance.

El cliente estuvo de acuerdo y añadió este servidor al alcance del compromiso. El objetivo sigue siendo el mismo: recopilar la mayor cantidad de información posible e identificar formas de utilizarla contra el sistema. Para proteger los datos del cliente, `HTB` creó un usuario llamado [name]. Por lo tanto, necesitamos obtener las credenciales de este usuario como prueba.

---

El primer paso de nuestra investigación fue realizar un **escaneo de puertos** contra el sistema objetivo para identificar servicios activos y puertos abiertos.

```bash
nmap -p- --open -n -Pn --min-rate 5000 -T5 -sSCV --disable-arp 10.129.12.142
```

---

Después de completar el escaneo, se identificaron múltiples puertos abiertos. Sin embargo, varios servicios destacaron por su relevancia desde una perspectiva de seguridad y sus posibles vectores de ataque:

* **NFS (Network File System)**
  Permite compartir archivos entre sistemas. Cuando está mal configurado, NFS puede permitir el acceso no autorizado a archivos sensibles.

* **RPC (Remote Procedure Call)**
  Permite que los programas ejecuten procedimientos en sistemas remotos. Si no está correctamente asegurado, puede ser abusado para ataques remotos o escalada de privilegios.

* **SMB (Server Message Block)**
  Utilizado para compartir archivos e impresoras en redes locales. Ciertas versiones de SMB tienen vulnerabilidades conocidas que pueden derivar en acceso no autorizado o ejecución remota de código.

---

### Enfoque en Servicios Críticos

Dado que **NFS**, **RPC** y **SMB** son servicios críticos, decidimos centrarnos en ellos para identificar posibles vulnerabilidades o configuraciones inseguras que pudieran permitir acceso no autorizado.

Comenzamos la explotación con **NFS**, ya que los servicios NFS mal configurados suelen exponer recursos compartidos.

Listamos los recursos NFS exportados utilizando:

```bash
showmount -e 10.129.12.142
```

<img src="/budahacksecurity/uploads/md_images/footprinting/f4.png" style="max-width:100%; border-radius:8px;">


---

La salida reveló un directorio compartido:

```
/TechSupport *
```

El asterisco (`*`) indica que el recurso compartido puede ser accesible por cualquier cliente, lo cual representa un riesgo de seguridad significativo.

Montamos el recurso compartido:

```bash
mkdir -p /tmp/NFS
sudo mount -t nfs 10.129.12.142:/TechSupport ./NFS -o nolock
```

<img src="/budahacksecurity/uploads/md_images/footprinting/f5.png" style="max-width:100%; border-radius:8px;">


---

Se descubrieron múltiples archivos `.txt`. Los leímos todos utilizando:

```bash
find . -name "*.txt" -exec cat {} \;
```

Esto reveló una conversación que contenía la contraseña del usuario **alex**.

<img src="/budahacksecurity/uploads/md_images/footprinting/f6.png" style="max-width:100%; border-radius:8px;">

---

A continuación, analizamos el **servicio SMB** expuesto utilizando las credenciales proporcionadas por el cliente:

```bash
smbclient -U alex -L //10.129.12.142
```

<img src="/budahacksecurity/uploads/md_images/footprinting/f7.png" style="max-width:100%; border-radius:8px;">

---

Entre los recursos compartidos disponibles, identificamos **devshare**. Nos conectamos a él utilizando las credenciales proporcionadas:

```bash
smbclient //10.129.12.142/devshare -U <user>
```

Dentro del recurso compartido, descubrimos un archivo llamado **important.txt**, que probablemente contenía información sensible.

<img src="/budahacksecurity/uploads/md_images/footprinting/f8.png" style="max-width:100%; border-radius:8px;">


---

Después de descargar `important.txt`, analizamos su contenido:

```bash
more important.txt
```

El archivo contenía la siguiente línea:

```text
sa:87N1ns@slls83
```

---

Utilizando las credenciales obtenidas previamente, nos conectamos al **servicio RDP**:

```bash
xfreerdp /u:alex /p:lol123!mD /v:10.129.12.142
```

Abrimos la base de datos como administrador.

<img src="/budahacksecurity/uploads/md_images/footprinting/f9.png" style="max-width:100%; border-radius:8px;">

---

Después de acceder exitosamente al sistema vía RDP, revisamos la base de datos SQL.

Utilizando **SQL Server Management Studio** o una interfaz similar, editamos los **primeros 200 registros** de la tabla `dbo.devsacc`.

<img src="/budahacksecurity/uploads/md_images/footprinting/f10.png" style="max-width:100%; border-radius:8px;">

Con base en los objetivos, se aplicaron diversas técnicas de enumeración, análisis de servicios y explotación controlada. Desde la identificación de servicios expuestos hasta el acceso a sistemas mediante FTP, SMB y RDP, se emplearon múltiples metodologías de pentesting ético.

Finalmente, tras acceder al sistema vía RDP y explorar la base de datos `devsacc`, se identificaron registros clave como el usuario `htb`, cumpliendo exitosamente con los requisitos del cliente.

Esto **concluye el laboratorio exitosamente**, con toda la evidencia requerida recopilada y documentada.

---

## Laboratorio de Footprinting – Difícil

---

El tercer servidor es un **servidor MX y administrativo** de la red interna. Este servidor también funciona como servidor de respaldo para las cuentas del dominio interno. Por lo tanto, `HTB` también creó un usuario llamado [name] aquí, cuyas credenciales debemos obtener.

---

Comenzamos con un **escaneo de puertos TCP** estándar, pero la enumeración individual de cada puerto no arrojó resultados útiles. Al cambiar a un **escaneo UDP**, identificamos un puerto abierto.

<img src="/budahacksecurity/uploads/md_images/footprinting/f11.png" style="max-width:100%; border-radius:8px;">

---

Enumeramos el **servicio SNMP (161)**:

```bash
snmpwalk -v2c -c backup 10.129.122.14
```

Descubrimos credenciales del usuario **tom**.

<img src="/budahacksecurity/uploads/md_images/footprinting/f12.png" style="max-width:100%; border-radius:8px;">

---

A continuación, enumeramos el **servicio IMAPS**:

```bash
openssl s_client --connect 10.129.122.14:imaps
```

Al interactuar con el servidor IMAP, encontramos una **clave privada SSH**:

```bash
1 LOGIN user password
1 LIST "" *
1 SELECT INBOX
1 FETCH 1 BODY[]
```

<img src="/budahacksecurity/uploads/md_images/footprinting/f13.png" style="max-width:100%; border-radius:8px;">

---

Guardamos la clave SSH y asignamos los permisos correctos:

```bash
chmod 600 id_rsa
ssh -i id_rsa tom@ip-address
```

---

Una vez dentro del sistema, notamos que podíamos leer el **`.bash_history` de tom**, lo cual reveló que había accedido a una **base de datos MySQL**. Dado que ya teníamos la contraseña de tom, nos conectamos al servidor MySQL:

```bash
mysql -u tom -p
```

<img src="/budahacksecurity/uploads/md_images/footprinting/f14.png" style="max-width:100%; border-radius:8px;">

---

Enumeramos el servidor MySQL y localizamos la **tabla de usuarios**, la cual contenía al usuario **htb** y su contraseña correspondiente.

<img src="/budahacksecurity/uploads/md_images/footprinting/f15.png" style="max-width:100%; border-radius:8px;">

