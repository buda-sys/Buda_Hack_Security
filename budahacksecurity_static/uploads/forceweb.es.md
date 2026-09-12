### Introducción

**ForceWeb** es un brute-forcer avanzado de login web, creado para poner a prueba la solidez de los sistemas de autenticación durante pentests autorizados. Envía plantillas de peticiones POST totalmente personalizables contra un formulario de login objetivo y trabaja mediante intentos de credenciales basados en wordlists.

---

### Característica clave: detección inteligente de fallos

La mayoría de los brute-forcers dependen de una coincidencia de cadena fija para decidir si un intento de login falló. ForceWeb, en cambio, analiza los patrones de respuesta del servidor para distinguir de forma confiable los intentos fallidos de un login exitoso — lo que lo hace adaptable a diferentes aplicaciones web y flujos de login sin necesidad de ajuste manual para cada objetivo.

---

### Repositorio

El código fuente es público en GitHub: [github.com/buda-sys/forceweb](https://github.com/buda-sys/forceweb)

### Estado

Estable y utilizable en compromisos reales. La documentación y los ejemplos de uso todavía se están ampliando.

> Próximamente más detalles sobre configuración, flags y ejemplos de uso en el mundo real.
