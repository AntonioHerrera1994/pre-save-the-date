# Pre Save The Date, sitio informativo (Astro)

```
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde se cambia cada cosa

- Precios, contacto, menú, preguntas y aliados: `src/data/site.ts`
- Textos de cada página: `src/pages/`
- Colores y tipografía: `src/styles/global.css`
- Título, descripción, canonical, Open Graph y schema: `src/layouts/Base.astro`
- Redirecciones: `public/_redirects`

Si cambias un precio, revisa también las descripciones en `src/pages/index.astro`, `paquetes.astro` e `invitaciones-digitales.astro`, y `public/llms.txt`.

## Prueba y lanzamiento

`SITIO_PUBLICO` está en `false` en `netlify.toml`: todas las páginas llevan `noindex` y no se cargan GA4 ni Meta.

Antes de mover el dominio:

1. Dar destino a `/paty-eduardo/` y `/pre-save-invitacion/` (fase 2) y activar sus líneas en `public/_redirects`. Si no, esos links dejan de abrir.
2. Mover WordPress y los endpoints del RSVP a su subdominio, y actualizar las URLs del API.
3. Completar `razonSocial` y `domicilio` en `src/data/site.ts` y revisar el aviso de privacidad.
4. Activar las notificaciones del formulario "asesoria" en Netlify y enviar una prueba.
5. Conservar los registros MX al cambiar el DNS.
6. Cambiar `SITIO_PUBLICO` a `true` y publicar.
7. Enviar `sitemap-index.xml` en Search Console y Bing.

## Efectos de scroll

- Revelado de fotos: envuelve la imagen en `<div class="rev">` (agrega `fondo` para el desplazamiento suave). Está en `global.css`.
- Capas del home: `.sobre`, `.tarjeta` y `.trabajo-cab` en `index.astro`. No pongas `overflow: hidden` en `.sobre`: rompe el efecto.
- En animaciones con `animation-timeline` usa `animation-name`, no el atajo `animation`: al compilar se fusionan y Chrome las ignora.
- Todo se apaga si la persona prefiere menos movimiento.

## Transición entre páginas (sobre con sello)

- Todo vive en `src/components/Sobre.astro`: dibujo, tiempos y colores. Para quitarla, borra `<Sobre />` de `Base.astro`.
- Velocidad: `--v` (.9 la primera vez de la visita, .6 en las siguientes; más bajo es más rápido).
- No corre con el botón "atrás", al abrir en otra pestaña, en enlaces externos ni si la persona prefiere menos movimiento.
- Imágenes: `src/assets/sobre/` (sello con la P del logo y textura de papel).

## Medición

Eventos: `click_whatsapp`, `select_plan`, `view_demo` y `generate_lead` (se dispara en `/gracias/`). Marca `click_whatsapp` y `generate_lead` como eventos clave en GA4. Solo miden en `pre-savethedate.com`.

No se usa Partytown: GA4 y Meta se cargan 1.2 s después de que la página termina de abrir.

## Tipografías

Se cargan del kit de Adobe Fonts `cgr3ppi`. En el proyecto web de Adobe conviene poner `font-display: swap`. La licencia no permite subir los archivos al sitio.
