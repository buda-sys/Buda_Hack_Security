

### Descripción

Al examinar el archivo PDF, la descripción del reto insinuaba que había información oculta dentro del documento. El primer enfoque fue analizar sus **metadatos**, ya que es una técnica común en los CTF para ocultar flags.

---

**Herramienta Utilizada**

**ExifTool** — una herramienta de línea de comandos ampliamente utilizada para leer, escribir y editar metadatos en todo tipo de archivos.
```python
exiftool documento.pdf
```

Al revisar la salida, el campo **Author** contenía una cadena sospechosa que no correspondía a un nombre convencional, sino a texto codificado en **Base64**.
```
Author: ZmxhZ3s0bHdheXNfYzNja19tM3Q0ZDR0YX0=
```

Luego se decodificó la cadena usando Base64:
```bash
echo "ZmxhZ3s0bHdheXNfYzNja19tM3Q0ZDR0YX0=" | base64 -d
```

<img src="/budahacksecurity/uploads/md_images/r/rr.png" style="max-width:100%; border-radius:8px;">