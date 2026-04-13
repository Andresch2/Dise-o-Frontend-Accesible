# Informe Tecnico - Modulo accesible de Gestion de cursos

**Universidad Cooperativa de Colombia**  
Programa Ingenieria de Software  
Asignatura: Ingenieria Web  
Estudiante: Nelson Andres Chaves Chaves  
Codigo: 829619  
Docente: Gustavo Sánchez Rodríguez  
Ciudad: Pasto-Nariño  
Fecha: 12/04/2026

## 1. Descripcion del modulo

Se desarrollo un modulo frontend llamado `Campus Claro`, orientado a la gestion de cursos de un sistema academico. La interfaz permite revisar cursos destacados, consultar tareas y alertas, abrir un dialogo con informacion ampliada y enviar una solicitud de apoyo academico.

La propuesta fue construida como una aplicacion web con `Vite + JavaScript`, priorizando accesibilidad desde la estructura base. El objetivo no fue solo "hacer que funcione", sino demostrar de manera verificable el cumplimiento de criterios WCAG 2.1 AA dentro de un contexto academico realista.

Para facilitar la sustentacion, el codigo quedo separado por responsabilidades en `src/data`, `src/ui`, `src/features` y `src/utils`, con comentarios puntuales en la logica de accesibilidad.

## 2. Consideraciones de accesibilidad elegidas

### 2.1 Navegacion completa por teclado

- `WCAG 2.1 - 2.1.1 Teclado (Nivel A)`
- Todo el modulo puede operarse sin mouse.
- Se admite navegacion con `Tab`, `Shift + Tab`, `Enter`, `Escape`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home` y `End`.
- El modal devuelve el foco al boton que lo abrio, evitando perdida de contexto.

### 2.2 Atributos WAI-ARIA en componentes interactivos

- `WCAG 2.1 - 4.1.2 Nombre, funcion, valor`
- Las pestanas usan `role="tablist"`, `role="tab"`, `aria-selected` y `aria-controls`.
- El detalle del curso usa `role="dialog"` y `aria-modal="true"`.
- Se incorporo una region `aria-live` para anunciar acciones como apertura/cierre del dialogo y envio del formulario.

### 2.3 Formularios accesibles

- `WCAG 2.1 - 1.3.1 Informacion y relaciones`
- `WCAG 2.1 - 3.3.1 Identificacion de errores`
- Cada campo tiene una etiqueta `label` asociada.
- Se agregaron mensajes de ayuda y mensajes de error por campo.
- Cuando un dato es invalido, el control recibe `aria-invalid="true"` y el foco va al primer campo con error.

### 2.4 Skip link y gestion de foco

- `WCAG 2.1 - 2.4.1 Evitar bloques`
- Al presionar `Tab` al inicio de la pagina aparece el enlace `Saltar al contenido principal`.
- Esto permite omitir la navegacion repetitiva y entrar directo al contenido importante.

Como apoyo a estas cuatro consideraciones, el modulo tambien utiliza `HTML semantico`, `texto alternativo`, `contraste legible` y `diseno responsive`, lo que fortalece el cumplimiento general de accesibilidad.

## 3. Fragmentos de codigo comentados

### 3.1 Skip link y estructura semantica

```html
<!-- Permite omitir la navegacion repetitiva con teclado -->
<a class="skip-link" href="#contenido-principal">Saltar al contenido principal</a>

<header class="site-header">...</header>
<main id="contenido-principal" tabindex="-1">...</main>
<footer class="site-footer">...</footer>
```

Este bloque permite que una persona que navega con teclado salte la barra de navegacion y llegue directamente al contenido central del sistema.

### 3.2 Pestanas accesibles con ARIA

```html
<div class="tab-list" role="tablist" aria-label="Secciones del panel academico">
  <button role="tab" aria-selected="true" aria-controls="panel-cursos-tab">Cursos</button>
  <button role="tab" aria-selected="false" aria-controls="panel-tareas">Tareas</button>
  <button role="tab" aria-selected="false" aria-controls="panel-alertas">Alertas</button>
</div>
```

```js
button.addEventListener('keydown', (event) => {
  // Home lleva a la primera pestana y End a la ultima.
  if (event.key === 'Home') activateTab(tabButtons[0])
  if (event.key === 'End') activateTab(tabButtons[tabButtons.length - 1])
})
```

Las pestanas exponen nombre, estado y relacion con su panel. Ademas, permiten navegacion con teclado siguiendo el patron recomendado por WAI-ARIA.

### 3.3 Dialogo modal accesible

```html
<section
  id="course-dialog"
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-description"
  tabindex="-1"
>
```

```js
if (event.key === 'Escape') {
  event.preventDefault()
  // Cierra el modal sin obligar al usuario a usar el mouse.
  closeDialog()
}
```

El dialogo anuncia su titulo y descripcion, atrapa el foco mientras esta abierto y se cierra con `Escape`.

### 3.4 Validacion accesible del formulario

```js
// Marca el campo como invalido para tecnologias de asistencia.
field.input.setAttribute('aria-invalid', 'true')
field.error.hidden = false
field.error.textContent = message

// Lleva el foco al primer error encontrado.
fields[errors[0].name].input.focus()
```

Cuando hay errores, la interfaz no solo cambia el estado visual: tambien comunica el problema de forma semantica y lleva el foco al lugar correcto.

## 4. Resultados de auditoria

Se validaron las secciones implementadas con las herramientas solicitadas por la guia:

- `Lighthouse`: puntaje de accesibilidad `100/100`
- `WAVE`: `0 Errors` y `0 Contrast Errors`

Evidencias disponibles en el repositorio:

- `docs/audits/lighthouse-manual.png`
- `docs/audits/wave-manual.png`

Analisis de resultados:

- En `Lighthouse`, la interfaz obtuvo `100/100` en accesibilidad, lo que indica buen uso de etiquetas, contraste adecuado, nombres accesibles y estructura comprensible.
- En `WAVE`, no se detectaron errores ni errores de contraste en la pagina evaluada.
- WAVE mostro `3 alerts` de revision manual, pero no correspondian a errores criticos. Estas alertas no impiden la entrega porque la guia solicita ausencia de errores criticos, no ausencia total de advertencias.
- Adicionalmente, se realizo prueba manual con teclado para comprobar el skip link, el cambio de pestanas, la apertura/cierre del modal y la validacion del formulario.

## 5. Dificultades encontradas y reflexion

La principal dificultad estuvo en equilibrar una interfaz visualmente atractiva con auditorias automatizadas estrictas. Algunas decisiones esteticas iniciales, como transparencias y fondos mas decorativos, hacian mas dificil defender el contraste y la legibilidad. La solucion fue simplificar la interfaz sin perder identidad visual.

Tambien fue necesario ajustar el comportamiento del modal para que no dejara botones fuera de la ventana en pantallas pequenas o alturas reducidas. Se resolvio agregando scroll interno y manteniendo el control del foco. Esto confirma que la accesibilidad no es una capa final sino una decision de arquitectura de interfaz desde el inicio.

Como reflexion final, el trabajo demuestra que cumplir con WCAG no solo mejora la nota de la actividad: tambien produce software mas claro, usable y profesional para cualquier usuario.
