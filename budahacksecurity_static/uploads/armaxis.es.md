### Descripción del desafío

En las profundidades de la Frontera, Armaxis impulsa el dominio del enemigo, enviando armas para aplastar la rebelión. Fortificada y oculta, controla las vitales cadenas de suministro. Sin embargo, una debilidad susurra una oportunidad, una grieta para exponer sus secretos y perturbar su poder.

### 1. Análisis

Para comenzar con este desafío, realizamos una exploración inicial de la aplicación web con el objetivo de identificar sus funcionalidades y comprender cómo podemos interactuar con ella.

Al ingresar, observamos que contamos con un panel de inicio de sesión y una bandeja de correo electrónico asociada a la dirección `test@email.htb`. Por lo tanto, nuestro primer paso será registrarnos utilizando este correo, ya que nos permitirá recibir los mensajes enviados por la aplicación.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis1.png" style="max-width:100%; border-radius:8px;">

Una vez completado el registro e iniciada la sesión, observamos que tenemos acceso a un dashboard. Sin embargo, por el momento, este se encuentra vacío y no muestra información relevante.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis2.png" style="max-width:100%; border-radius:8px;">

Después de revisar las funcionalidades disponibles, decidimos centrarnos en la opción de **cambio de contraseña**, con el objetivo de analizar cómo funciona el proceso de recuperación de cuentas.

Al solicitar el cambio de contraseña, observamos que la aplicación envía un token a la bandeja de entrada del usuario `test@email.htb`.

Aquí encontramos un comportamiento interesante: el token recibido también puede utilizarse para intentar cambiar la contraseña de otra dirección de correo electrónico. Esto nos lleva a plantear la posibilidad de que la aplicación no esté verificando correctamente a qué cuenta pertenece el token.

Por lo tanto, si conseguimos identificar la dirección de correo electrónico del administrador revisando el código de la aplicación, podríamos comprobar si es posible utilizar el token generado desde nuestra cuenta de prueba para realizar el proceso de recuperación de la cuenta del administrador.

Cabe destacar que el token es de un solo uso, por lo que, una vez utilizado, no puede volver a emplearse.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis3.png" style="max-width:100%; border-radius:8px;">

#### 1.2 Análisis del código de la aplicación web

Después de identificar el posible problema en el proceso de recuperación de contraseñas, nuestro siguiente paso será revisar los archivos de la aplicación web para encontrar información que nos ayude a continuar con el desafío.

Para ello, comenzamos inspeccionando la estructura de directorios del proyecto:

```
tree
```

Al revisar los archivos, encontramos uno llamado `database.js`, dentro del directorio `challenge`. Este archivo nos llama la atención porque contiene información relacionada con los usuarios registrados en la aplicación.

Decidimos buscar referencias a posibles cuentas administrativas utilizando el siguiente comando:

```
cat challenge/database.js | grep -rnE "admin|ADMIN|Administrators|administrador" 2>/dev/null
```

Como resultado, encontramos la siguiente información:

```
challenge/database.js:54:        "admin@armaxis.htb",
challenge/database.js:56:        "admin",
```

De esta manera, conseguimos identificar la dirección de correo electrónico del administrador: `admin@armaxis.htb`.

Recordemos que anteriormente descubrimos que el token generado desde nuestra cuenta de prueba podía utilizarse para intentar cambiar la contraseña de otras direcciones de correo. Ahora que conocemos el correo del administrador, tenemos la información necesaria para comprobar esta hipótesis.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis4.png" style="max-width:100%; border-radius:8px;">

#### 1.3 Análisis de la funcionalidad de Markdown

Continuando con la revisión del código fuente, encontramos otra funcionalidad interesante en el archivo `markdown.js`. Al inspeccionar su contenido, observamos la siguiente función:

```
function parseMarkdown(content) {
    if (!content) return '';
    return md.render(
        content.replace(/\!\[.*?\]\((.*?)\)/g, (match, url) => {
            try {
                const fileContent = execSync(`curl -s ${url}`);
                const base64Content = Buffer.from(fileContent).toString('base64');
                return `<img src="data:image/*;base64,${base64Content}" alt="Embedded Image">`;
            } catch (err) {
                console.error(`Error fetching image from URL ${url}:`, err.message);
                return `<p>Error loading image: ${url}</p>`;
            }
        })
    );
}
```

Al analizar esta función, observamos que la aplicación procesa el contenido Markdown y busca imágenes utilizando su sintaxis habitual.

Sin embargo, encontramos algo importante en la forma en que se procesan estas imágenes: el backend utiliza `execSync()` para ejecutar un comando `curl -s` con la URL proporcionada.

Posteriormente, el contenido obtenido se convierte a Base64 y se incorpora dentro de una etiqueta HTML `<img>` para mostrar la imagen en la aplicación.

Esto nos llama la atención porque la URL se introduce directamente dentro del comando del sistema operativo, sin observarse una validación previa en el fragmento de código analizado.

### 2. Explotación de la lectura de archivos locales

Aprovechando el comportamiento que encontramos en la función `parseMarkdown()`, decidimos probar si podíamos utilizar el esquema `file://` para acceder a archivos locales del servidor.

```
![test](file://flag.txt)
```

La prueba fue exitosa. La aplicación procesó la referencia al archivo local, obtuvo su contenido y posteriormente lo convirtió a Base64 para incorporarlo dentro de una etiqueta HTML `<img>`.

Como resultado, obtuvimos la siguiente respuesta:

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis5.png" style="max-width:100%; border-radius:8px;">

Al observar la respuesta, identificamos que el contenido obtenido se encontraba codificado en Base64. Por lo tanto, procedimos a decodificarlo y conseguimos recuperar la flag del desafío:

```
echo "SFRCe200cmtkMHduX2J1Z3NfMW5fdGgzX3cxbGQhfQo=" | base64 -d
```

Con esto confirmamos que fue posible acceder a un archivo local del servidor aprovechando el procesamiento inseguro de las referencias a imágenes Markdown.

Este comportamiento representa una vulnerabilidad de **lectura arbitraria de archivos locales (Local File Read)**, ya que la aplicación permite recuperar contenido del sistema de archivos del servidor a través de una funcionalidad que originalmente estaba destinada a mostrar imágenes.
