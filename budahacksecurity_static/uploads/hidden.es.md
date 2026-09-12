
**Descripción**

Se proporciona una imagen JPG aparentemente ordinaria. El objetivo es descubrir el payload oculto y extraer la flag.

---

### Revisión de Metadatos con ExifTool
```bash
exiftool img.jpg
```

Al analizar la salida, se encontró un campo con una cadena codificada en **Base64** dentro de los comentarios de la imagen.

---

**Decodificación de la Cadena Base64**

La cadena encontrada en los metadatos era:
```
c3RlZ2hpZGU6Y0VGNmVuZHZjbVE9
```

Al decodificarla:
```bash
echo -n "c3RlZ2hpZGU6Y0VGNmVuZHZjbVE9" | base64 -d
```

**Resultado:**
```
steghide:cEF6endvcmQ=
```

Esto reveló que el archivo utilizaba **Steghide** y que la contraseña también estaba codificada en Base64.

---

### Decodificación de la Contraseña
```bash
echo -n "cEF6endvcmQ=" | base64 -d
```

**Contraseña obtenida:**
```
pAzzword
```

---

**Extracción del Archivo Oculto**

Con la contraseña descubierta, se extrajo el contenido oculto:
```bash
steghide extract -sf img.jpg
Enter passphrase: pAzzword
```

Steghide extrajo exitosamente el archivo **flag.txt**.

---

**Flag**
```
picoCTF{h1dd3n_1n_1m4g3_1c55ccd0}
```

---

### Conclusión

La flag estaba oculta dentro de la imagen JPG usando **Steghide**. La clave para resolverlo fue encontrar una cadena **Base64 anidada** en los metadatos: la primera capa revelaba la herramienta utilizada y la segunda capa contenía la contraseña para extraer el archivo oculto.