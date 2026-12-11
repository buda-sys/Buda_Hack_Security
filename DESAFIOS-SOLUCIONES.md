# 🧩 Guía de los desafíos CTF de la terminal

> **Guía de soluciones.** Este archivo está en la raíz del repo
> (`Buda_Hack_Security/`), **fuera** de `budahacksecurity_static/`, así que **no**
> se publica en la web con Vercel. Está versionado en GitHub (visible en el repo),
> pero **nunca se sirve en budahacksecurity.fun**. Contiene las soluciones y flags.
>
> En la propia terminal del sitio también puedes escribir **`ver solución`**
> (o `solution` / `reveal`) dentro de un reto para ver la respuesta y su flag.

Los retos viven en la **terminal interactiva** de la página de inicio
(`index.html`). Todo es **simulado y educativo**: no hay exploits reales ni
malware; los comandos (`nmap`, `hashcat`, etc.) muestran una salida guionada.

---

## 🎮 Cómo se juega

1. Haz clic en la terminal del inicio y **escribe un rol**:
   `pentester`, `redteam`, `cracker`, `analyst` o `forensics`.
2. **Elige la dificultad** escribiendo su nombre o su número:
   `intro` (1) · `easy`/`facil` (2) · `medium`/`media` (3) · `hard`/`dificil` (4) · `expert`/`experto` (5).
3. Lee el *brief*, investiga con los comandos que indica, y responde con
   `submit <respuesta>`.
4. Comandos siempre disponibles:
   - `hint` → pista progresiva (3 por reto)
   - `ver solución` (o `solution` / `reveal`) → revela la respuesta y la flag del reto
   - `help` → comandos del reto actual
   - `clear` → limpia la pantalla
   - `back` → volver a elegir dificultad
   - `roles` → volver a elegir rol
5. Al acertar sale **Flag capturada** y el reto queda marcado con ✓
   (se guarda en el navegador, en `localStorage`).

---

## 🟡 PENTESTER — reconocimiento y explotación

| # | Dificultad | Reto | Comando clave | Respuesta | Flag |
|---|-----------|------|---------------|-----------|------|
| 1 | intro | Banner del servidor | `curl -I http://10.10.14.7` | `apache` | `BHS{s3rv3r_b4nn3r}` |
| 2 | easy | Reconocimiento de puertos | `nmap 10.10.14.7` | `8080` | `BHS{p0rt_sc4n_r3c0n}` |
| 3 | media | Fuga en robots.txt | `curl http://10.10.14.7/robots.txt` | `/secret-admin` | `BHS{r0b0ts_l3ak}` |
| 4 | difícil | Directorio oculto | `gobuster dir -u http://10.10.14.7` | `/admin` | `BHS{d1r_brut3_f0rc3}` |
| 5 | experto | Bypass de login (SQLi) | `source` | `' OR '1'='1` | `BHS{sql1_4uth_byp4ss}` |

**Detalle:**
1. `curl -I` muestra la cabecera `Server: Apache/2.4.49` → `submit apache`.
2. `nmap 10.10.14.7` → el único puerto `open` es `8080/tcp` → `submit 8080`.
3. `curl .../robots.txt` → la línea `Disallow: /secret-admin/` → `submit /secret-admin`.
4. `gobuster ...` lista rutas; `/admin` responde 200 → `submit /admin`.
5. El login usa `... WHERE user='$u' AND pass='$p'`. Un payload que vuelve
   la condición siempre verdadera, p. ej. `submit ' OR '1'='1`
   (también acepta `' or 1=1-- -`).

---

## 🟣 RED TEAM — evasión y C2  (conceptual)

| # | Dificultad | Reto | Respuesta | Flag |
|---|-----------|------|-----------|------|
| 1 | intro | Evadir el AV | `in-memory` / `fileless` | `BHS{f1l3l3ss_3x3c}` |
| 2 | easy | Sacar el beacon | `dns` | `BHS{dns_tunn3l}` |
| 3 | media | Silenciar el escáner | `amsi` | `BHS{4ms1_byp4ss}` |
| 4 | difícil | Permanecer tras reinicio | `run` | `BHS{r3g_run_k3y}` |
| 5 | experto | Volcar credenciales | `lsass` | `BHS{cr3d_dump}` |

**Detalle:**
1. Ejecutar el payload **en memoria** (fileless / carga reflectiva) evita que el EDR
   escanee algo en disco → `submit in-memory` (o `fileless`).
2. Un canal que casi siempre sale de la red es la resolución de nombres: túnel
   sobre **DNS** → `submit dns`.
3. Windows pasa los scripts a **AMSI** (Antimalware Scan Interface) → `submit amsi`.
4. La clave de registro **Run** (`HKCU\...\CurrentVersion\Run`) auto-inicia al
   iniciar sesión → `submit run`.
5. Las credenciales se vuelcan desde el proceso **lsass** → `submit lsass`.

---

## 🔵 CRACKER — contraseñas y hashes

| # | Dificultad | Reto | Comando clave | Respuesta | Flag |
|---|-----------|------|---------------|-----------|------|
| 1 | intro | Identificar el hash | `hashid <hash>` | `md5` | `BHS{h4sh_1d}` |
| 2 | easy | Identificar el hash largo | `hashid <hash>` | `sha-256` | `BHS{sh4256_1d}` |
| 3 | media | Romper el hash | `hashcat -m 0 hash rockyou.txt` | `password` | `BHS{cr4ck3d_1t}` |
| 4 | difícil | Leer /etc/shadow | — | `sha-512` | `BHS{sh4d0w_6}` |
| 5 | experto | Saltar el cracking | — | `pass-the-hash` | `BHS{p4ss_th3_h4sh}` |

**Detalle:**
1. `5f4dcc3b...cf99` tiene 32 hex → **MD5** → `submit md5`.
2. Un hash de 64 hex es **SHA-256** → `submit sha-256`.
3. `hashcat` lo rompe con rockyou → el texto es `password` → `submit password`.
4. En `/etc/shadow`, el prefijo `$6$` indica **SHA-512** → `submit sha-512`.
5. Autenticarse reutilizando el hash NTLM sin romperlo = **Pass-the-Hash**
   → `submit pass-the-hash` (o `pth`).

---

## 🟦 ANALYST — blue team y SOC

| # | Dificultad | Reto | Comando clave | Respuesta | Flag |
|---|-----------|------|---------------|-----------|------|
| 1 | intro | Detecta al atacante | `grep Failed` | `192.168.1.50` | `BHS{brut3_d3t3ct3d}` |
| 2 | easy | Nombra el ataque | — | `brute force` | `BHS{att4ck_1d}` |
| 3 | media | Revisa el archivo | — | `virustotal` | `BHS{vt_l00kup}` |
| 4 | difícil | Atrapa el callback | `netstat -ano` | `beacon` | `BHS{c2_b34c0n}` |
| 5 | experto | Halla la persistencia | — | `scheduled task` | `BHS{sch3d_t4sk}` |

**Detalle:**
1. En el `auth.log`, la IP con muchos `Failed password` es `192.168.1.50`
   → `submit 192.168.1.50`.
2. Muchos intentos fallidos y luego uno exitoso = **fuerza bruta**
   → `submit brute force` (o `fuerza bruta`).
3. Para comprobar el hash de un archivo contra malware conocido: **VirusTotal**
   → `submit virustotal`.
4. `netstat` muestra conexiones repetidas al mismo host cada ~60s =
   **beacon / callback** de C2 → `submit beacon`.
5. Una tarea que lanza `powershell -enc ...` cada 10 min es una
   **tarea programada** → `submit scheduled task` (o `tarea programada`).

---

## 🩷 FORENSICS — DFIR y evidencia

| # | Dificultad | Reto | Comando clave | Respuesta | Flag |
|---|-----------|------|---------------|-----------|------|
| 1 | intro | Decodifica el token | `base64 -d` | `BUDA-sys` | `BHS{b4s3_d3c0d3d}` |
| 2 | easy | Cadena oculta | `strings note.bin` | `BHS{str1ngs_rev34l}` | `BHS{str1ngs_rev34l}` |
| 3 | media | Magic bytes | `xxd evidence.dat` | `png` | `BHS{m4g1c_byt3s}` |
| 4 | difícil | Caza de metadatos | `exiftool clue.jpg` | `BHS{3x1f_m3t4}` | `BHS{3x1f_m3t4}` |
| 5 | experto | Oculto en los píxeles | — | `steganography` | `BHS{st3g0_lsb}` |

**Detalle:**
1. `QlVEQS1zeXM=` en Base64 decodifica a `BUDA-sys` → `submit BUDA-sys`.
2. `strings note.bin` revela la línea `BHS{str1ngs_rev34l}` → se envía esa flag.
3. Los bytes `89 50 4E 47` son la firma de un **PNG** → `submit png`.
4. `exiftool` muestra el campo *User Comment* con `BHS{3x1f_m3t4}` → se envía.
5. Ocultar datos en los bits menos significativos de los píxeles =
   **esteganografía** → `submit steganography`.

---

## 🛠️ Dónde editar o añadir retos

Todo el motor y los retos están en `budahacksecurity_static/index.html`,
dentro del bloque de script marcado:

```
/* ── Mission terminal: roles → difficulty → CTF challenges ── */
```

Cada reto es un objeto en el arreglo `CH` con esta forma:

```js
{ id:'pt-recon', role:'pentester', diff:'easy', ps:'pentester@target:~$',
  flag:'BHS{...}',
  title:{en:'...', es:'...'},
  brief:{en:'...', es:'...'},
  cmds:{ nmap:nmapScan },        // comandos de investigación (opcional)
  check:function(v){ return v==='8080'; },  // valida el submit
  hints:[{en,es},{en,es},{en,es}] }
```

- `role`: pentester | redteam | cracker | analyst | forensics
- `diff`: intro | easy | medium | hard | expert (uno por rol → se elige por nombre)
- `check(v)`: recibe el texto tras `submit ` y devuelve `true/false`
- Para añadir un comando nuevo, crea una función que use `print(...)` /
  `delay([...])` y agrégala en `cmds`.

Tras editar: `node scripts/build-light-theme.mjs`, luego `git add` + `commit`,
`git push` y `npx vercel --prod` desde la raíz del repo.
