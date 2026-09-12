
McSkidy nos dejó una carta en `/home/mcskidy/Documents` que nos permite obtener acceso a la clave de la **Side Quest 1**, accesible a través de  
https://tryhackme.com/adventofcyber25/sidequest

Al revisar el archivo que McSkidy nos dejó, dice:

```bash
From: mcskidy
To: whoever finds this

I had a brief moment when nobody was watching. I took advantage of it.

I managed to plant some clues in the account.
If you manage to access the user below and look carefully,
those three small "easter eggs" will combine to form a password
that unlocks another message I encrypted in the directory
/home/eddi_knapp/Documents/.
I didn’t want unwanted people to see it.

Access the user account:
username: eddi_knapp
password: S0someting1Sc0ming

There are three hidden easter eggs.
They combine to form the password that opens my encrypted vault.

Clues (one for each egg):

1)
I travel with your session, not with your file trunk.
Open the little pouch your shell carries when you arrive.

2)
The tree shows today; the rings remember yesterday.
Read the old pages of the ledger.

3)
When pixels sleep, their tails sometimes whisper simple words.
Listen to the tail.

Find the fragments, join them in order, and use the resulting password to decrypt the message I left. Be careful: I had to be quick and only left just enough to ask for help.

~ McSkidy


Aquí podemos ver que McSkidy dejó **tres fragmentos de contraseña ocultos**, uno por cada pista.
Primero, iniciamos sesión como el usuario `eddi_knapp`.

```bash
su eddi_knapp
pass: S0someting1Sc0ming
```

---

## Fragmento 1 — Resolviendo la Primera Pista

**Pista #1**

```bash
I travel with your session, not with your file trunk.
Open the little pouch your shell carries when you arrive.
```

### Interpretación técnica

La pista apunta a un fragmento que:

* viaja con la **sesión del usuario**
* no forma parte de los archivos de configuración estándar
* está ligado al entorno de la shell

En lugar de archivos persistentes como `~/.bash_history`, realizamos una **búsqueda recursiva** dentro del directorio del usuario.

### Búsqueda dirigida con `grep`

```bash
grep -ri "PASS\|pass\|FRAG\|frag" .
```

Resultado:

```bash
PASSFRAG1=3ast3r
```

Esto confirma el **primer fragmento de contraseña**, almacenado como una variable de entorno que viaja con la sesión.

---

## Fragmento 3 — Resolviendo la Tercera Pista

**Pista #3**

```bash
When pixels sleep, their tails sometimes whisper simple words.
Listen to the tail.
```

### Interpretación técnica

Esta pista hace referencia claramente a:

* datos relacionados con imágenes (“pixels”)
* datos ocultos o secundarios (“sleep”)
* contenido al final del archivo (“tail”)

Existe un archivo sospechoso en el directorio Pictures:

```bash
/Pictures/.easter_egg
```

Aunque no es una imagen en sí, almacena **metadatos relacionados con imágenes**, coincidiendo con la pista.

### Búsqueda recursiva

```bash
grep -ri "PASS\|pass\|FRAG\|frag" .
```

Resultado:

```bash
PASSFRAG3: c0M1nG
```

Este fragmento estaba oculto dentro de un archivo de metadatos oculto, coincidiendo perfectamente con la pista.

---

## Fragmento 2 — Resolviendo la Segunda Pista

**Pista #2**

```bash
The tree shows today; the rings remember yesterday.
Read the old pages of the ledger.
```

### Interpretación

Esta metáfora apunta directamente a **Git**:

* tree (árbol) → working tree (estado actual)
* rings (anillos) → historial de commits
* ledger (libro mayor) → log de commits

Mientras enumerábamos el sistema, descubrimos un repositorio oculto:

```bash
.secrets_git
```

Lo exploramos:

```bash
cd ~/.secrets_git/.git
```

Listamos los commits:

```bash
git log --oneline

e924698 (HEAD -> master) remove sensitive note
d12875c add private note
```

El commit más antiguo parece sospechoso. Lo inspeccionamos:

```bash
git show d12875c
```

Salida:

```bash
========================================
Private note from McSkidy
========================================
We hid things to buy time.
PASSFRAG2: -1s-
```

---

## Combinando los fragmentos

```bash
3ast3r-1s-c0M1nG
```

---

## Descifrando el mensaje de McSkidy

```bash
cd /home/eddi_knapp/Document

gpg --pinentry-mode=loopback --passphrase "3ast3r-1s-c0M1nG" -d mcskidy_note.txt.gpg
```

### Mensaje descifrado

```bash
Congratulations! You found all the fragments and reached this file.

Below is the list that should be active on the site. If you replace the contents of /home/socmas/2025/wishlist.txt with this exact list (one item per line, no numbering), the site will recognize it and the takeover bug will be stopped.

Hardware security keys (YubiKey or similar)
Commercial password manager subscriptions (team seats)
Endpoint detection & response (EDR) licenses
Secure remote access appliances (jump boxes)
Cloud workload scanning credits (container/image scanning)
Threat intelligence feed subscription

Secure code review / SAST tool access
Dedicated secure test lab VM pool
Incident response runbook templates and playbooks
Electronic safe drive with encrypted backups

UNLOCK_KEY: 91J6X7R4FQ9TQPM9JX2Q9X2Z
```

---

## Corrigiendo el sitio web

Reemplazamos el contenido de `/home/socmas/2025/wishlist.txt` exactamente de la siguiente manera:

```bash
Hardware security keys (YubiKey or similar)
Commercial password manager subscriptions (team seats)
Endpoint detection & response (EDR) licenses
Secure remote access appliances (jump boxes)
Cloud workload scanning credits (container/image scanning)
Threat intelligence feed subscription

Secure code review / SAST tool access
Dedicated secure test lab VM pool
Incident response runbook templates and playbooks
Electronic safe drive with encrypted backups
```

Recargamos el sitio:

```bash
http://<IP>:8081
```

<img src="/budahacksecurity/uploads/md_images/mcskidy/m.png" style="max-width:100%; border-radius:8px;">

---

## Descifrando la salida del sitio web

```bash
cd /tmp
nano website_output.txt
```

Pegamos el texto cifrado y guardamos.

```bash
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -salt -base64 \
-in /tmp/website_output.txt \
-out /tmp/decoded_message.txt \
-pass pass:'91J6X7R4FQ9TQPM9JX2Q9X2Z'
```

```bash
cat /tmp/decoded_message.txt
```

Salida:

```bash
Well done! The vulnerability is fixed.
THM{w3lcome_2_A0c_2025}

NEXT STEP:
Use the FLAG as the password to unlock:
/home/eddi_knapp/.secret/dir
```

---

## Obteniendo la clave de la side quest

```bash
gpg --decrypt dir.tar.gz.gpg > dir.tar.gz
```

Contraseña:

```bash
THM{w3lcome_2_A0c_2025}
```

<img src="/budahacksecurity/uploads/md_images/mcskidy/b.png" style="max-width:100%; border-radius:8px;">

```bash
tar -xf dir.tar.gz
cd dir
xdg-open sq1.png
```

<img src="/budahacksecurity/uploads/md_images/mcskidy/a.png" style="max-width:100%; border-radius:8px;">

### Clave de la Side Quest 1

```bash
now_you_see_me
```
