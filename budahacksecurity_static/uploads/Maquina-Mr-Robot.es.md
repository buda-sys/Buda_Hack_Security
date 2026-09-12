
# Escaneo de Puertos

El primer paso es realizar un escaneo de puertos usando **Nmap**.

```bash
nmap -sC -sV -T4 target_ip
```

El escaneo muestra los siguientes puertos abiertos:

* **80** (HTTP)
* **443** (HTTPS)

<img src="/budahacksecurity/uploads/md_images/robot/robot.png" style="max-width:100%; border-radius:8px;">

Al acceder al puerto **80**, encontramos un sitio web que simula una interfaz de terminal.

<img src="/budahacksecurity/uploads/md_images/robot/robots2.png" style="max-width:100%; border-radius:8px;">

Una pista sugiere buscar **robots**, lo que nos lleva a inspeccionar el archivo `robots.txt`.

---

# Enumeración de Robots.txt

Dentro de `robots.txt` descubrimos dos archivos:

* `key-1-of-3.txt`
* `fsociety.dic`

<img src="/budahacksecurity/uploads/md_images/robot/robot3.png" style="max-width:100%; border-radius:8px;">

El archivo `fsociety.dic` es una **wordlist** que más adelante se usará para ataques de fuerza bruta.

<img src="/budahacksecurity/uploads/md_images/robot/robots4.png" style="max-width:100%; border-radius:8px;">

Al descargar el archivo `key-1-of-3.txt`, obtenemos la **primera key**.

<img src="/budahacksecurity/uploads/md_images/robot/robots5.png" style="max-width:100%; border-radius:8px;">

---

# Enumeración de Directorios

A continuación, enumeramos directorios usando **Gobuster**.

```bash
gobuster dir -u http://target -w /usr/share/wordlists/dirb/common.txt
```

<img src="/budahacksecurity/uploads/md_images/robot/robots6.png" style="max-width:100%; border-radius:8px;">

Durante la enumeración descubrimos:

* Página de inicio de sesión de WordPress
* Un archivo de texto codificado en Base64

---

# Decodificación Base64

El archivo descubierto contiene datos codificados.

Después de decodificar el contenido en Base64 obtenemos **credenciales**.

<img src="/budahacksecurity/uploads/md_images/robot/robots7.png" style="max-width:100%; border-radius:8px;">

<img src="/budahacksecurity/uploads/md_images/robot/robots8.png" style="max-width:100%; border-radius:8px;">

Estas credenciales parecen estar relacionadas con **WordPress**.

---

# Acceso a WordPress

Usando las credenciales accedemos al panel de administración de WordPress.

<img src="/budahacksecurity/uploads/md_images/robot/robots9.png" style="max-width:100%; border-radius:8px;">

---

# Ataque de Fuerza Bruta

Una investigación más profunda revela que la máquina está inspirada en la serie de TV **Mr Robot**, donde el personaje principal es **Elliot**.

Usando **Burp Suite**, interceptamos las cookies y confirmamos que el nombre de usuario **elliot** existe.

<img src="/budahacksecurity/uploads/md_images/robot/robots11.png" style="max-width:100%; border-radius:8px;">

Realizamos un ataque de fuerza bruta usando **Hydra** con la wordlist `fsociety.dic`.

```bash
hydra -l elliot -P fsociety.dic target http-post-form
```

<img src="/budahacksecurity/uploads/md_images/robot/robot12.png" style="max-width:100%; border-radius:8px;">

Eventualmente descubrimos la contraseña correcta.

---

# Reverse Shell

Dentro del panel de WordPress modificamos un **archivo PHP del tema activo** y subimos una reverse shell.

<img src="/budahacksecurity/uploads/md_images/robot/robots13.png" style="max-width:100%; border-radius:8px;">

Después de modificar la dirección IP en el código de la shell e iniciar un listener, accedemos a la shell.

<img src="/budahacksecurity/uploads/md_images/robot/robots14.png" style="max-width:100%; border-radius:8px;">

Una vez dentro del sistema encontramos el archivo que contiene la **segunda key**.

<img src="/budahacksecurity/uploads/md_images/robot/robots15.png" style="max-width:100%; border-radius:8px;">

---

# Cracking de Hash

También encontramos un hash que crackeamos usando:

**John the Ripper**

<img src="/budahacksecurity/uploads/md_images/robot/robots16.png" style="max-width:100%; border-radius:8px;">

 **Hashcat**

<img src="/budahacksecurity/uploads/md_images/robot/robots17.png" style="max-width:100%; border-radius:8px;">

La contraseña recuperada nos permite acceder a `key.txt` y obtener la **segunda key**.

---

# Escalada de Privilegios

Mientras enumeramos el sistema descubrimos que **nmap se puede ejecutar con privilegios elevados**.

<img src="/budahacksecurity/uploads/md_images/robot/robots19.png" style="max-width:100%; border-radius:8px;">

Esto nos permite explotar el **modo interactivo de nmap** para escalar privilegios.

Una vez que obtenemos **acceso root**, navegamos a:

```
/root
```

Ahí encontramos `key.txt` que contiene la **tercera y última key**.
---


