
## Escenario

Estás realizando una prueba de penetración de aplicación web para una empresa de desarrollo de software y se te ha encomendado probar la última versión de su aplicación web de red social. Intenta usar las diversas técnicas aprendidas en este módulo para identificar y explotar múltiples vulnerabilidades encontradas en la aplicación web.

Los detalles de inicio de sesión se proporcionan en la siguiente pregunta.

**Intenta escalar tus privilegios y explotar diferentes vulnerabilidades para leer la flag ubicada en `/flag.php`.**

---

## Acceso Inicial

Iniciamos sesión en la aplicación usando las credenciales proporcionadas:

```bash
htb-student:Academy_student!
```

---

## Identificando IDOR

<img src="/budahacksecurity/uploads/md_images/web_attack/w.png" style="max-width:100%; border-radius:8px;">

Recargamos la página e interceptamos la petición usando **Burp Suite** para analizar los datos enviados al servidor.

<img src="/budahacksecurity/uploads/md_images/web_attack/w1.png" style="max-width:100%; border-radius:8px;">

Observamos que el parámetro `uid` tiene el valor `74` en la petición interceptada. Modificamos este valor a `uid=70` y reenviamos la petición.

<img src="/budahacksecurity/uploads/md_images/web_attack/w2.png" style="max-width:100%; border-radius:8px;">

Después de confirmar que es posible acceder a la información de otros usuarios modificando el parámetro `uid` sin ninguna validación o autenticación adicional, confirmamos la presencia de una vulnerabilidad **IDOR (Insecure Direct Object Reference)**.

---

## Análisis del Código Fuente

Mientras revisamos el código fuente, identificamos un script de JavaScript que valida al usuario en base al parámetro `uid`, el cual se envía al endpoint `/api.php/user/` para recuperar la información del usuario.

```javascript
$(document).ready(function() {
    fetch(`/api.php/user/${$.cookie("uid")}`, {
        method: 'GET'
    }).then(function(response) {
        return response.json();
    }).then(function(json) {
        $("#full_name").html(json['full_name']);
        $("#company").html(json['company']);
    });
});
```

Esto indica que podemos usar **Burp Intruder** para enumerar valores válidos de `uid` e identificar el que corresponde al usuario **administrador**.

---

## Identificando al Administrador

<img src="/budahacksecurity/uploads/md_images/web_attack/w3.png" style="max-width:100%; border-radius:8px;">

---

## Explotando HTTP Verb Tampering

Mientras analizamos la funcionalidad de cambio de contraseña en la sección **Settings**, interceptamos la petición correspondiente y observamos que se realiza usando el método HTTP `POST`. A pesar de contar con privilegios de administrador, la aplicación rechaza la acción.

Para probar si existen controles de acceso incorrectos, cambiamos el método HTTP de `POST` a `GET` para verificar si es posible eludir los mecanismos de seguridad implementados y cambiar exitosamente la contraseña del administrador.

<img src="/budahacksecurity/uploads/md_images/web_attack/w4.png" style="max-width:100%; border-radius:8px;">

Después de cambiar la contraseña del administrador, iniciamos sesión usando las nuevas credenciales y observamos que el panel de administración contiene un widget que permite agregar eventos al diccionario. Interceptamos la petición asociada a esta funcionalidad usando **Burp Suite**.

<img src="/budahacksecurity/uploads/md_images/web_attack/w5.png" style="max-width:100%; border-radius:8px;">

---

## Explotación de Inyección XML / XXE

Al interceptar la petición, observamos que el cuerpo de la petición contiene etiquetas XML. En base a esto, procedemos a analizar si es posible manipular estas etiquetas para recuperar la flag.

<img src="/budahacksecurity/uploads/md_images/web_attack/w6.png" style="max-width:100%; border-radius:8px;">

Identificamos que la aplicación permite leer archivos locales a través del valor de la etiqueta `name`. Para explotar este comportamiento, definimos una **entidad externa (`ENTITY SYSTEM`)** usando `php://filter` con codificación Base64. Esto nos permite recuperar el contenido del archivo de la flag sin romper la estructura del documento XML.

