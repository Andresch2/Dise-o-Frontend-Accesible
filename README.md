# Campus Claro - Gestion de cursos accesible

Proyecto frontend creado para la actividad de `Ingenieria Web` sobre accesibilidad web A11Y. El modulo representa una interfaz de `Gestion de cursos` para un sistema academico y demuestra varias practicas alineadas con `WCAG 2.1 nivel AA`.

## Caracteristicas de accesibilidad implementadas

- `Navegacion completa por teclado` con `Tab`, `Shift + Tab`, `Enter`, `Escape`, `Home`, `End` y flechas para las pestanas.
- `WAI-ARIA` en tabs y modal: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-haspopup="dialog"` y `role="dialog"`.
- `Formulario accesible` con `label`, ayudas descriptivas, mensajes de error y `aria-invalid`.
- `Skip link` visible al enfocar para saltar directo al contenido principal.
- `HTML semantico` usando `header`, `nav`, `main`, `section`, `article`, `aside` y `footer`.
- `Texto alternativo` en la imagen principal del modulo.
- `Diseno responsive` con soporte de lectura y uso en pantallas pequenas.

## Tecnologias

- `Vite`
- `JavaScript`
- `HTML semantico`
- `CSS`

## Organizacion del codigo

- `src/data`: datos del modulo academico.
- `src/ui`: estructura HTML principal de la interfaz.
- `src/features`: comportamiento de tabs, modal y formulario.
- `src/utils`: utilidades pequenas de accesibilidad, como anuncios con `aria-live`.

## Ejecucion local

```bash
npm install
npm run dev
```

## Evidencias del proyecto

### Vista principal

![Vista principal del modulo](docs/screenshots/app-home.png)

### Vista movil

![Vista movil del modulo](docs/screenshots/app-mobile.png)

### Auditoria Lighthouse

- Puntaje de accesibilidad: `100/100`
- Captura manual tomada en Chrome DevTools: `docs/audits/lighthouse-manual.png`

![Captura manual de Lighthouse](docs/audits/lighthouse-manual.png)

### Auditoria WAVE

- Resultado visible en la captura: `0 Errors` y `0 Contrast Errors`
- Captura manual tomada en la extension WAVE: `docs/audits/wave-manual.png`

![Captura manual de WAVE](docs/audits/wave-manual.png)

## Estructura del repositorio

```text
.
|-- docs
|   |-- audits
|   |-- screenshots
|   `-- informe-tecnico.md
|-- public
|   `-- course-hero.svg
|-- src
|   |-- data
|   |-- features
|   |-- ui
|   |-- utils
|   |-- main.js
|   `-- style.css
|-- index.html
|-- package.json
`-- README.md
```

## Informe tecnico

El informe solicitado en la actividad esta en:

- `docs/informe-tecnico.md`
- `docs/Informe-Tecnico.pdf`


