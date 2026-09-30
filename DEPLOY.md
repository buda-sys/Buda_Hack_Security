# Cómo publicar cambios sin GitHub (Vercel CLI)

Mientras la integración de GitHub con Vercel no funcione, los `git push` **no** despliegan la web.
Los cambios se publican desde tu PC con la **Vercel CLI**. Todo lo de abajo se ejecuta en una terminal
(PowerShell o Git Bash).

> ⚠️ **Regla de oro:** ejecuta los comandos de Vercel **siempre desde la raíz del repo**
> (`Buda_Hack_Security/`), **nunca** desde `budahacksecurity_static/`.
> Vercel ya sabe que la web está en esa subcarpeta (Settings → Root Directory). Si lo lanzas desde la
> subcarpeta falla con: *"The specified Root Directory "budahacksecurity_static" does not exist"*.

---

## 0. Preparación (solo la primera vez en cada PC)

Necesitas [Node.js](https://nodejs.org) instalado (`node -v` debe responder).

```bash
cd C:\Users\ismael\Documents\GitHub\Buda_Hack_Security
npx vercel login                                   # abre el navegador; entra con tu email o con Google
npx vercel link --yes --project buda-hack-security # enlaza la carpeta con el proyecto que ya existe
```

- `vercel link` crea la carpeta `.vercel/` (ya está en `.gitignore`, no se sube a git).
- Si crea un `.env.local`, puedes borrarlo: es un token temporal y no se necesita para desplegar.
  Tampoco se sube a Vercel porque `.vercelignore` excluye `**/.env*`.
- Si `vercel link` añade líneas `.vercel` / `.env*` al `.gitignore`, descártalas con
  `git checkout -- .gitignore` (ya estaban cubiertas).

---

## 1. Flujo normal para cualquier cambio

```bash
cd C:\Users\ismael\Documents\GitHub\Buda_Hack_Security

# 1) Haz tus cambios en budahacksecurity_static/ …

# 2) (Opcional) Míralo en local
cd budahacksecurity_static
node scripts/build-rss.mjs            # valida data/updates.json y genera rss.xml
python -m http.server 8080            # abre http://localhost:8080  (Ctrl+C para parar)
cd ..

# 3) Guarda el cambio en git (historial local; el push es opcional, sirve de copia)
git add -A
git commit -m "describe el cambio"

# 4) Vista previa en una URL temporal (no toca la web real)
npx vercel

# 5) Publicar en producción (www.budahacksecurity.fun)
npx vercel --prod
```

Al terminar, la CLI muestra `Production URL: https://www.budahacksecurity.fun`. Abre la web en el
navegador y comprueba que todo se ve bien (con curl puede salir 429 si el Firewall/Attack Mode está activo;
en el navegador pasa normal).

> El formulario de API (`/api/subscribe`) **solo funciona en Vercel**, no con `python -m http.server`.

---

## 2. Publicar una novedad (banner + Novedades + RSS)

Todo sale de **un solo archivo**: `budahacksecurity_static/data/updates.json`.

1. **Añade la entrada** al principio de `entries`:

   ```json
   {
     "id": "2026-10-15-kerberoasting",
     "date": "2026-10-15",
     "title": "Red Team doc: Kerberoasting",
     "title_es": "Documento Red Team: Kerberoasting",
     "description": "Short description in English.",
     "description_es": "Descripción corta en español.",
     "link": "redteam.html"
   }
   ```

   - `id`: único, solo letras, números, `-` y `_` (se usa como ancla: `updates.html#<id>`).
   - `date`: formato `AAAA-MM-DD`.
   - `link`: ruta de la web (`redteam.html`, `ver.html?doc=slug`…) o URL `https://…`.

2. **Actualiza el banner** en el mismo archivo (`banner`): nuevo `text` / `text_es`, `link` y
   **cambia el `id`** (si no cambias el id, quien cerró el banner anterior no verá el nuevo).
   Para ocultarlo: `"enabled": false`.

3. **Comprueba** que el JSON es válido:
   ```bash
   node budahacksecurity_static/scripts/build-rss.mjs
   ```
   Si hay un error (id repetido, fecha mal escrita, coma de más…) te dice cuál. En Vercel el build también
   fallaría y **se quedaría online la versión anterior**, así que nada se rompe.

4. **Publica**: `git commit` + `npx vercel --prod` (sección 1).

5. **Envía el newsletter** (opcional) desde Brevo → *Campaigns → Create an email campaign* → lista
   del newsletter, enlazando a `https://www.budahacksecurity.fun/updates.html#<id>`.

---

## 3. Variables de entorno (newsletter)

Se gestionan en el panel (Vercel → proyecto → *Settings → Environment Variables*) o con la CLI:

```bash
npx vercel env ls                                   # ver cuáles hay
npx vercel env add BREVO_API_KEY production         # te pide el valor (no queda en el historial)
npx vercel env rm  BREVO_API_KEY production         # borrar
```

Variables necesarias (ver `budahacksecurity_static/.env.example`):
`BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID`, `BREVO_DOI_REDIRECT_URL`, `TURNSTILE_SECRET_KEY`.

> Después de cambiar variables hay que **volver a desplegar** (`npx vercel --prod`) para que se apliquen.

La *site key* pública de Turnstile va en `budahacksecurity_static/assets/js/updates.js`
(`TURNSTILE_SITE_KEY`). La *secret key* **nunca** en el código: solo en Vercel.

---

## 4. Si algo sale mal: volver atrás

```bash
npx vercel ls                   # lista de despliegues (el más reciente arriba)
npx vercel rollback             # vuelve producción al despliegue anterior
```

O desde el panel: *Deployments* → despliegue bueno → menú `⋯` → **Promote to Production**.

---

## 5. Si añades algo externo (scripts, fuentes, iframes…)

La web tiene una **Content-Security-Policy** en `budahacksecurity_static/vercel.json`. Si añades un script,
estilo, fuente o iframe de un dominio nuevo, el navegador lo bloqueará hasta que añadas ese dominio a la
directiva correspondiente (`script-src`, `style-src`, `font-src`, `frame-src`…).
Síntoma: algo no carga y en la consola (F12) aparece *"Refused to load … Content Security Policy"*.

---

## 5b. Modo claro / oscuro

- El botón ☀️/🌙 del menú lo añade `assets/js/theme.js` y recuerda la elección de cada visitante
  (por defecto: oscuro).
- El CSS del modo claro de cada página **se genera solo** al desplegar (`scripts/build-light-theme.mjs`
  → `assets/css/light/*.css`, no se sube a git). Si cambias colores en el `<style>` de una página, no
  tienes que hacer nada: el próximo `npx vercel --prod` lo regenera.
- Para verlo en local antes de desplegar: `node budahacksecurity_static/scripts/build-light-theme.mjs`.
- Ajustes finos del modo claro (a mano): `assets/css/theme-light.css`. Ese archivo gana sobre el generado.
- Las terminales, los bloques de código, la pantalla de carga y las imágenes de las tarjetas se quedan
  oscuros a propósito. Si creas un componente nuevo que deba quedarse oscuro, añade su clase a la lista
  `KEEP_DARK` en los tres sitios: `build-light-theme.mjs`, `theme-light.css` y `theme.js`.

---

## 6. Problemas conocidos

| Problema | Solución |
|---|---|
| `Root Directory "budahacksecurity_static" does not exist` | Estás en la subcarpeta. `cd ..` a la raíz del repo y repite. |
| `vercel` pide login otra vez | `npx vercel login` |
| La web muestra la versión vieja | Recarga con Ctrl+F5; revisa que `vercel --prod` terminó con *ready*. |
| curl/bots reciben 429 | Firewall o Attack Mode de Vercel activo; con navegador funciona. |
| Windows Defender borra un write-up de `uploads/` | Detecta payloads como malware. Recupéralo con `git checkout -- <ruta>` y excluye **solo ese archivo** en Seguridad de Windows, o neutraliza el payload en el Markdown. |

---

## 7. Cuando GitHub vuelva a funcionar

Cuando GitHub quite la marca de la cuenta (ticket en <https://support.github.com/contact>):

1. Instala la app de Vercel en GitHub (Vercel → *Add New → Project → Install*), solo para
   `Buda_Hack_Security` (y `Hexasecurity_catalogo`).
2. Conecta el repo: Vercel → proyecto → *Settings → Git → GitHub → Connect*, o desde la raíz del repo:
   ```bash
   npx vercel git connect
   ```
3. A partir de ahí, cada `git push` a `main` vuelve a desplegar solo. La CLI sigue sirviendo como plan B.
