# Portafolio_Adisleidis-

Portafolio de **Adisleidis Valon**, diseñadora UI/UX. Sitio estático de una sola página con formulario de contacto conectado a una Vercel Function.

## Stack

- HTML, CSS y JavaScript sin build ni dependencias.
- Una Vercel Function (`api/contact.js`) para enviar el formulario.
- Fuentes de Google Fonts.

## Estructura

- `index.html` — página completa (única home).
- `api/contact.js` — endpoint `POST /api/contact`.
- `Imagenes/` — fotos del sitio.
- `logo-avp.png` — logo optimizado usado en la página.
- `favicon.svg` — icono del sitio.
- `.env.example` — variables de entorno del formulario.

## Desarrollo local

Solo para revisar el diseño:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000`.

Para probar también el formulario, usa Vercel CLI (requiere `npm i -g vercel`):

```bash
vercel dev
```

## Desplegar en Vercel

1. Importa `https://github.com/MaikelMC/Portafolio_Adisleidis-` en Vercel.
2. Framework preset: **Other**.
3. Build command: vacío. Output directory: `.`.
4. Configura las variables de entorno del formulario (ver abajo).
5. Deploy.

También puede desplegarse desde la CLI con `vercel --prod`.

## Configurar el formulario

Elige **una** de las dos opciones en Vercel → Project → Settings → Environment Variables.

### Opción A: webhook (recomendada)

Crea un endpoint en Formspree, Make, Zapier, n8n o tu propio servicio y define:

```
CONTACT_WEBHOOK_URL=https://tu-webhook
```

El endpoint recibe un `POST` JSON con:

```json
{ "name": "...", "email": "...", "message": "...", "source": "portafolio", "submittedAt": "..." }
```

### Opción B: email con Resend

```
RESEND_API_KEY=re_...
CONTACT_TO=hola@adisleidis.studio
CONTACT_FROM=Portafolio <no-reply@tudominio.com>
```

`CONTACT_FROM` debe usar un dominio verificado en Resend.

Mientras no haya configuración, el formulario muestra un aviso y el email de contacto directo.

## Contenido pendiente

- Enlaces reales de Behance, Dribbble, LinkedIn e Instagram (ahora son `#`).
- Testimonios reales (la sección está reservada).
- Casos completos de los proyectos (los enlaces llevan a `#contacto`).
