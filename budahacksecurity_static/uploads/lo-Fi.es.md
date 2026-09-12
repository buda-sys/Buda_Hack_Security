
## Enumeración

La **fase de enumeración** se centra en recopilar la mayor cantidad de información posible del sistema objetivo con el fin de identificar configuraciones incorrectas, debilidades o vulnerabilidades que puedan explotarse posteriormente.

<img src="/budahacksecurity/uploads/md_images/lofi/lofi.png" style="max-width:100%; border-radius:8px;">

Comenzamos visitando la aplicación objetivo a través del navegador, donde se nos presenta lo que parece ser una **página web de streaming de música**. A primera vista, la aplicación parece simple e inofensiva, pero este tipo de funcionalidad suele depender del manejo de archivos en el backend, lo cual puede introducir vulnerabilidades como **Local File Inclusion (LFI)**.

<img src="/budahacksecurity/uploads/md_images/lofi/lofi1.png" style="max-width:100%; border-radius:8px;">

Para entender mejor cómo funciona la aplicación, interceptamos la petición HTTP utilizando **Burp Suite**. Una vez interceptada, la enviamos a **Repeater** para modificar manualmente los parámetros y observar cómo responde el servidor.

Durante este análisis, identificamos un parámetro que parece hacer referencia a archivos locales del servidor. Al manipular este parámetro, podemos probar la vulnerabilidad de **Local File Inclusion (LFI)** intentando payloads de directory traversal como:

```text
../../../../etc/passwd
```

Esto confirma que la aplicación no valida ni sanitiza adecuadamente la entrada del usuario antes de utilizarla en operaciones de archivos.

<img src="/budahacksecurity/uploads/md_images/lofi/lofi2.png" style="max-width:100%; border-radius:8px;">

Una vez confirmada la vulnerabilidad LFI, la aprovechamos para leer archivos sensibles del sistema. Dado que el objetivo de la máquina es obtener la **flag**, intentamos incluir el archivo donde esta se encuentra almacenada.

Al elaborar el payload adecuado y enviarlo a través de Burp Repeater, logramos obtener exitosamente el contenido del archivo de la flag.

<img src="/budahacksecurity/uploads/md_images/lofi/lofi3.png" style="max-width:100%; border-radius:8px;">

En este punto, el objetivo se ha completado exitosamente. La vulnerabilidad ha sido identificada, explotada, y la flag ha sido obtenida.

**Máquina completada.**

---

### Notas Adicionales

* Este desafío destaca cómo las **aplicaciones simples** pueden introducir igualmente **vulnerabilidades críticas** si la entrada del usuario no se maneja adecuadamente.
* **Local File Inclusion (LFI)** a menudo puede derivar en:

  * Divulgación de archivos sensibles del sistema
  * Acceso al código fuente de la aplicación
  * Filtración de credenciales
  * En algunos casos, **Remote Code Execution (RCE)** cuando se combina con log poisoning o funcionalidades de carga de archivos
* La validación adecuada de entradas, el uso de listas blancas (allow-listing) y el manejo seguro de archivos son esenciales para prevenir este tipo de vulnerabilidades.
