from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
WORD_PATH = DOCS / "Informe-Tecnico-A11Y.docx"
HTML_PATH = DOCS / "informe-tecnico.html"

APP_HOME = DOCS / "screenshots" / "app-home.png"
LIGHTHOUSE = DOCS / "audits" / "lighthouse-manual.png"
WAVE = DOCS / "audits" / "wave-manual.png"


def set_font(run, name="Arial", size=11, bold=False, italic=False):
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:eastAsia"), name)
    run.font.size = Pt(size)
    run.bold = bold
    run.italic = italic


def shade_cell(cell, fill="F4F4F4"):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def add_center_paragraph(doc, text, size=12, bold=False, spacing_after=0):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(spacing_after)
    run = p.add_run(text)
    set_font(run, size=size, bold=bold)
    return p


def add_heading(doc, text, level=1):
    p = doc.add_paragraph()
    if level == 1:
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(6)
        run = p.add_run(text)
        set_font(run, size=15, bold=True)
    else:
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(4)
        run = p.add_run(text)
        set_font(run, size=12, bold=True)
    return p


def add_normal_paragraph(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.15
    run = p.add_run(text)
    set_font(run, size=11)
    return p


def add_bullets(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.line_spacing = 1.1
        run = p.add_run(item)
        set_font(run, size=11)


def add_code_box(doc, title, code_text):
    add_heading(doc, title, level=2)
    table = doc.add_table(rows=1, cols=1)
    table.style = "Table Grid"
    cell = table.cell(0, 0)
    shade_cell(cell)
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.0
    run = p.add_run(code_text)
    set_font(run, name="Consolas", size=9)


def add_image(doc, image_path, width_cm, caption):
    doc.add_picture(str(image_path), width=Cm(width_cm))
    picture_paragraph = doc.paragraphs[-1]
    picture_paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER

    caption_paragraph = doc.add_paragraph()
    caption_paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    caption_paragraph.paragraph_format.space_after = Pt(8)
    run = caption_paragraph.add_run(caption)
    set_font(run, size=10, italic=True)


def build_cover(doc):
    for _ in range(5):
        doc.add_paragraph()

    add_center_paragraph(
        doc,
        "UNIVERSIDAD COOPERATIVA DE COLOMBIA",
        size=14,
        bold=True,
        spacing_after=4,
    )
    add_center_paragraph(
        doc,
        "Programa Ingenieria de Software",
        size=12,
        bold=True,
        spacing_after=16,
    )
    add_center_paragraph(doc, "Informe tecnico", size=18, bold=True, spacing_after=6)
    add_center_paragraph(doc, "Diseno Frontend Accesible", size=15, spacing_after=4)
    add_center_paragraph(
        doc, "Modulo accesible de Gestion de cursos", size=12, spacing_after=24
    )

    add_center_paragraph(doc, "Asignatura: Ingenieria Web", size=11, spacing_after=2)
    add_center_paragraph(
        doc, "Estudiante: Nelson Andres Chaves Chaves", size=11, spacing_after=2
    )
    add_center_paragraph(doc, "Codigo: 829619", size=11, spacing_after=2)
    add_center_paragraph(
        doc, "Docente: Gustavo Sanchez Rodriguez", size=11, spacing_after=2
    )
    add_center_paragraph(doc, "Ciudad: Pasto-Narino", size=11, spacing_after=2)
    add_center_paragraph(doc, "Fecha: 12/04/2026", size=11, spacing_after=0)

    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)


def build_document():
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(3)
    section.right_margin = Cm(3)

    normal = doc.styles["Normal"]
    normal.font.name = "Arial"
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
    normal.font.size = Pt(11)

    build_cover(doc)

    add_heading(doc, "1. Descripcion del modulo")
    add_normal_paragraph(
        doc,
        "Se desarrollo un modulo frontend llamado Campus Claro, orientado a la gestion "
        "de cursos de un sistema academico. La interfaz permite revisar cursos destacados, "
        "consultar tareas y alertas, abrir un dialogo con informacion ampliada y enviar "
        "una solicitud de apoyo academico.",
    )
    add_normal_paragraph(
        doc,
        "La solucion fue construida con Vite, JavaScript, HTML semantico y CSS. "
        "Ademas, el codigo se organizo por responsabilidades en modulos pequenos "
        "para facilitar el mantenimiento y la sustentacion del trabajo.",
    )
    add_image(
        doc,
        APP_HOME,
        11.5,
        "Figura 1. Vista principal del modulo Gestion de cursos.",
    )

    add_heading(doc, "2. Cuatro consideraciones de accesibilidad elegidas")

    add_heading(doc, "2.1 Navegacion completa por teclado", level=2)
    add_bullets(
        doc,
        [
            "Criterio WCAG 2.1: 2.1.1 Teclado (Nivel A).",
            "Toda la funcionalidad del modulo puede operarse sin usar mouse.",
            "Se probaron las teclas Tab, Shift + Tab, Enter, Escape y flechas en la interaccion principal.",
            "Las pestanas cambian con el teclado y el modal se cierra con Escape.",
        ],
    )

    add_heading(doc, "2.2 Atributos WAI-ARIA en componentes interactivos", level=2)
    add_bullets(
        doc,
        [
            "Criterio WCAG 2.1: 4.1.2 Nombre, funcion y valor.",
            "Las pestanas usan role=\"tablist\", role=\"tab\", aria-selected y aria-controls.",
            "El detalle del curso usa role=\"dialog\" y aria-modal=\"true\".",
            "Se implemento una region aria-live para anunciar acciones importantes a lectores de pantalla.",
        ],
    )

    add_heading(doc, "2.3 Formularios accesibles", level=2)
    add_bullets(
        doc,
        [
            "Criterios WCAG 2.1: 1.3.1 Informacion y relaciones, y 3.3.1 Identificacion de errores.",
            "Cada campo del formulario tiene su etiqueta label asociada.",
            "Se incluyeron mensajes de ayuda, mensajes de error y el atributo aria-invalid cuando aplica.",
            "El foco se mueve al primer campo con error para orientar al usuario.",
        ],
    )

    add_heading(doc, "2.4 Skip link y gestion de foco", level=2)
    add_bullets(
        doc,
        [
            "Criterio WCAG 2.1: 2.4.1 Evitar bloques.",
            "Al presionar Tab al inicio de la pagina aparece el enlace Saltar al contenido principal.",
            "El modal devuelve el foco al boton que lo abrio, conservando el contexto de navegacion.",
            "Se ajusto el modal para que el contenido largo tenga desplazamiento interno y sus botones siempre sean accesibles.",
        ],
    )

    add_heading(doc, "3. Fragmentos de codigo comentados")

    add_code_box(
        doc,
        "3.1 Skip link y estructura semantica",
        """<!-- Permite omitir la navegacion repetitiva con teclado -->
<a class="skip-link" href="#contenido-principal">Saltar al contenido principal</a>

<!-- tabindex=-1 permite mover el foco al contenido principal -->
<main id="contenido-principal" tabindex="-1">...</main>""",
    )
    add_normal_paragraph(
        doc,
        "Este fragmento permite que una persona que navega con teclado omita la barra "
        "de navegacion y llegue directamente al contenido principal del modulo.",
    )

    add_code_box(
        doc,
        "3.2 Pestanas accesibles con ARIA",
        """<div class="tab-list" role="tablist" aria-label="Secciones del panel academico">
  <button role="tab" aria-selected="true" aria-controls="panel-cursos-tab">Cursos</button>
  <button role="tab" aria-selected="false" aria-controls="panel-tareas">Tareas</button>
</div>

// Actualiza aria-selected y deja solo la tab activa en la tabulacion
button.setAttribute("aria-selected", isSelected)""",
    )
    add_normal_paragraph(
        doc,
        "Las pestanas exponen nombre, estado y relacion con su panel, lo que mejora la "
        "interpretacion por tecnologias de asistencia.",
    )

    add_code_box(
        doc,
        "3.3 Dialogo modal accesible",
        """<section
  id="course-dialog"
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-description"
  tabindex="-1"
>

// Devuelve el foco al control que abrio el modal
if (lastFocusedElement instanceof HTMLElement) {
  lastFocusedElement.focus()
}""",
    )
    add_normal_paragraph(
        doc,
        "El dialogo anuncia su nombre y descripcion, mantiene el foco dentro del modal "
        "y permite cierre con teclado.",
    )

    add_code_box(
        doc,
        "3.4 Validacion accesible del formulario",
        """// Marca el campo como invalido para tecnologias de asistencia
field.input.setAttribute("aria-invalid", "true")
field.error.hidden = false
field.error.textContent = message

// Lleva el foco al primer error encontrado
fields[errors[0].name].input.focus()""",
    )
    add_normal_paragraph(
        doc,
        "La validacion no depende solo del color, ya que comunica el error mediante "
        "texto visible y semantica accesible.",
    )

    add_heading(doc, "4. Analisis de resultados de auditoria")
    add_normal_paragraph(
        doc,
        "Se realizaron pruebas de accesibilidad con Lighthouse y WAVE, tal como lo "
        "solicita la guia de la actividad. Estas herramientas se aplicaron sobre el "
        "proyecto ejecutado localmente en Google Chrome.",
    )
    add_bullets(
        doc,
        [
            "Lighthouse: puntuacion de accesibilidad 100/100.",
            "WAVE: 0 Errors y 0 Contrast Errors en la pagina evaluada.",
            "WAVE presento 3 alerts, pero estas advertencias no corresponden a errores criticos.",
            "Ademas, se hizo comprobacion manual con teclado para validar navegacion, foco y cierre del modal.",
        ],
    )
    add_image(
        doc,
        LIGHTHOUSE,
        11.5,
        "Figura 2. Resultado de auditoria en Lighthouse con puntuacion 100 en accesibilidad.",
    )
    add_image(
        doc,
        WAVE,
        11.5,
        "Figura 3. Resultado de WAVE con 0 errores y 0 errores de contraste.",
    )

    add_heading(doc, "5. Dificultades encontradas y reflexion")
    add_normal_paragraph(
        doc,
        "Una de las principales dificultades fue equilibrar una interfaz agradable "
        "visualmente con una implementacion clara y defendible en accesibilidad. "
        "Durante el desarrollo fue necesario simplificar algunos estilos y ajustar el "
        "tamano del modal para evitar que ciertos controles quedaran fuera del area visible.",
    )
    add_normal_paragraph(
        doc,
        "Tambien fue importante organizar el codigo en modulos pequenos y agregar "
        "comentarios utiles, porque la actividad exige poder explicar cada fragmento "
        "entregado. Esto permitio relacionar con mayor claridad la interfaz, la logica "
        "y los criterios WCAG aplicados.",
    )
    add_normal_paragraph(
        doc,
        "Como reflexion final, este trabajo demuestra que la accesibilidad no debe "
        "agregarse al final del proyecto. Desde la estructura semantica, el teclado, "
        "el foco, los mensajes de error y los atributos ARIA, cada decision influye "
        "en que el sistema sea mas usable, profesional e inclusivo.",
    )

    doc.save(WORD_PATH)
    print(WORD_PATH)


def build_html():
    html = """<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Informe tecnico - Diseno Frontend Accesible</title>
  <style>
    @page { margin: 1.8cm; }
    body {
      font-family: Arial, sans-serif;
      color: #111;
      margin: 0;
      background: #fff;
    }
    .cover {
      page-break-after: always;
      text-align: center;
      padding: 120px 40px 80px;
    }
    .cover h1 {
      font-size: 26px;
      margin: 10px 0;
    }
    .cover h2 {
      font-size: 20px;
      margin: 8px 0;
      font-weight: normal;
    }
    .cover p {
      font-size: 16px;
      margin: 8px 0;
    }
    .page {
      max-width: 820px;
      margin: 0 auto;
      padding: 10px 10px 20px;
    }
    h1 {
      font-size: 24px;
      margin: 18px 0 10px;
    }
    h2 {
      font-size: 18px;
      margin: 14px 0 8px;
    }
    p, li {
      font-size: 14px;
      line-height: 1.55;
    }
    ul {
      padding-left: 22px;
      margin-top: 6px;
    }
    pre {
      background: #f3f3f3;
      border: 1px solid #d7d7d7;
      border-radius: 6px;
      padding: 12px;
      font-family: Consolas, monospace;
      font-size: 12px;
      line-height: 1.45;
      white-space: pre-wrap;
      word-break: break-word;
    }
    figure {
      margin: 16px 0 20px;
      text-align: center;
    }
    img {
      border: 1px solid #cfcfcf;
      max-width: 100%;
      height: auto;
    }
    .app-image {
      width: 72%;
    }
    .audit-image {
      width: 68%;
    }
    figcaption {
      color: #444;
      font-size: 12px;
      margin-top: 6px;
    }
  </style>
</head>
<body>
  <section class="cover">
    <p><strong>UNIVERSIDAD COOPERATIVA DE COLOMBIA</strong></p>
    <p><strong>Programa Ingenieria de Software</strong></p>
    <h1>Informe tecnico</h1>
    <h2>Diseno Frontend Accesible</h2>
    <p>Modulo accesible de Gestion de cursos</p>
    <br />
    <p>Asignatura: Ingenieria Web</p>
    <p>Estudiante: Nelson Andres Chaves Chaves</p>
    <p>Codigo: 829619</p>
    <p>Docente: Gustavo Sanchez Rodriguez</p>
    <p>Ciudad: Pasto-Narino</p>
    <p>Fecha: 12/04/2026</p>
  </section>

  <section class="page">
    <h1>1. Descripcion del modulo</h1>
    <p>Se desarrollo un modulo frontend llamado Campus Claro, orientado a la gestion de cursos de un sistema academico. La interfaz permite revisar cursos destacados, consultar tareas y alertas, abrir un dialogo con informacion ampliada y enviar una solicitud de apoyo academico.</p>
    <p>La solucion fue construida con Vite, JavaScript, HTML semantico y CSS. Ademas, el codigo se organizo por responsabilidades en modulos pequenos para facilitar el mantenimiento y la sustentacion del trabajo.</p>
    <figure>
      <img class="app-image" src="screenshots/app-home.png" alt="Vista principal del modulo de gestion de cursos" />
      <figcaption>Figura 1. Vista principal del modulo Gestion de cursos.</figcaption>
    </figure>

    <h1>2. Cuatro consideraciones de accesibilidad elegidas</h1>
    <h2>2.1 Navegacion completa por teclado</h2>
    <ul>
      <li>Criterio WCAG 2.1: 2.1.1 Teclado (Nivel A).</li>
      <li>Toda la funcionalidad del modulo puede operarse sin usar mouse.</li>
      <li>Se probaron las teclas Tab, Shift + Tab, Enter, Escape y flechas en la interaccion principal.</li>
      <li>Las pestanas cambian con el teclado y el modal se cierra con Escape.</li>
    </ul>

    <h2>2.2 Atributos WAI-ARIA en componentes interactivos</h2>
    <ul>
      <li>Criterio WCAG 2.1: 4.1.2 Nombre, funcion y valor.</li>
      <li>Las pestanas usan role="tablist", role="tab", aria-selected y aria-controls.</li>
      <li>El detalle del curso usa role="dialog" y aria-modal="true".</li>
      <li>Se implemento una region aria-live para anunciar acciones importantes a lectores de pantalla.</li>
    </ul>

    <h2>2.3 Formularios accesibles</h2>
    <ul>
      <li>Criterios WCAG 2.1: 1.3.1 Informacion y relaciones, y 3.3.1 Identificacion de errores.</li>
      <li>Cada campo del formulario tiene su etiqueta label asociada.</li>
      <li>Se incluyeron mensajes de ayuda, mensajes de error y el atributo aria-invalid cuando aplica.</li>
      <li>El foco se mueve al primer campo con error para orientar al usuario.</li>
    </ul>

    <h2>2.4 Skip link y gestion de foco</h2>
    <ul>
      <li>Criterio WCAG 2.1: 2.4.1 Evitar bloques.</li>
      <li>Al presionar Tab al inicio de la pagina aparece el enlace Saltar al contenido principal.</li>
      <li>El modal devuelve el foco al boton que lo abrio, conservando el contexto de navegacion.</li>
      <li>Se ajusto el modal para que el contenido largo tenga desplazamiento interno y sus botones siempre sean accesibles.</li>
    </ul>

    <h1>3. Fragmentos de codigo comentados</h1>
    <h2>3.1 Skip link y estructura semantica</h2>
    <pre>&lt;!-- Permite omitir la navegacion repetitiva con teclado --&gt;
&lt;a class="skip-link" href="#contenido-principal"&gt;Saltar al contenido principal&lt;/a&gt;

&lt;!-- tabindex=-1 permite mover el foco al contenido principal --&gt;
&lt;main id="contenido-principal" tabindex="-1"&gt;...&lt;/main&gt;</pre>
    <p>Este fragmento permite que una persona que navega con teclado omita la barra de navegacion y llegue directamente al contenido principal del modulo.</p>

    <h2>3.2 Pestanas accesibles con ARIA</h2>
    <pre>&lt;div class="tab-list" role="tablist" aria-label="Secciones del panel academico"&gt;
  &lt;button role="tab" aria-selected="true" aria-controls="panel-cursos-tab"&gt;Cursos&lt;/button&gt;
  &lt;button role="tab" aria-selected="false" aria-controls="panel-tareas"&gt;Tareas&lt;/button&gt;
&lt;/div&gt;

// Actualiza aria-selected y deja solo la tab activa en la tabulacion
button.setAttribute("aria-selected", isSelected)</pre>
    <p>Las pestanas exponen nombre, estado y relacion con su panel, lo que mejora la interpretacion por tecnologias de asistencia.</p>

    <h2>3.3 Dialogo modal accesible</h2>
    <pre>&lt;section
  id="course-dialog"
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-description"
  tabindex="-1"
&gt;

// Devuelve el foco al control que abrio el modal
if (lastFocusedElement instanceof HTMLElement) {
  lastFocusedElement.focus()
}</pre>
    <p>El dialogo anuncia su nombre y descripcion, mantiene el foco dentro del modal y permite cierre con teclado.</p>

    <h2>3.4 Validacion accesible del formulario</h2>
    <pre>// Marca el campo como invalido para tecnologias de asistencia
field.input.setAttribute("aria-invalid", "true")
field.error.hidden = false
field.error.textContent = message

// Lleva el foco al primer error encontrado
fields[errors[0].name].input.focus()</pre>
    <p>La validacion no depende solo del color, ya que comunica el error mediante texto visible y semantica accesible.</p>

    <h1>4. Analisis de resultados de auditoria</h1>
    <p>Se realizaron pruebas de accesibilidad con Lighthouse y WAVE, tal como lo solicita la guia de la actividad. Estas herramientas se aplicaron sobre el proyecto ejecutado localmente en Google Chrome.</p>
    <ul>
      <li>Lighthouse: puntuacion de accesibilidad 100/100.</li>
      <li>WAVE: 0 Errors y 0 Contrast Errors en la pagina evaluada.</li>
      <li>WAVE presento 3 alerts, pero estas advertencias no corresponden a errores criticos.</li>
      <li>Ademas, se hizo comprobacion manual con teclado para validar navegacion, foco y cierre del modal.</li>
    </ul>
    <figure>
      <img class="audit-image" src="audits/lighthouse-manual.png" alt="Resultado de Lighthouse con accesibilidad 100" />
      <figcaption>Figura 2. Resultado de auditoria en Lighthouse con puntuacion 100 en accesibilidad.</figcaption>
    </figure>
    <figure>
      <img class="audit-image" src="audits/wave-manual.png" alt="Resultado de WAVE con 0 errores y 0 errores de contraste" />
      <figcaption>Figura 3. Resultado de WAVE con 0 errores y 0 errores de contraste.</figcaption>
    </figure>

    <h1>5. Dificultades encontradas y reflexion</h1>
    <p>Una de las principales dificultades fue equilibrar una interfaz agradable visualmente con una implementacion clara y defendible en accesibilidad. Durante el desarrollo fue necesario simplificar algunos estilos y ajustar el tamano del modal para evitar que ciertos controles quedaran fuera del area visible.</p>
    <p>Tambien fue importante organizar el codigo en modulos pequenos y agregar comentarios utiles, porque la actividad exige poder explicar cada fragmento entregado. Esto permitio relacionar con mayor claridad la interfaz, la logica y los criterios WCAG aplicados.</p>
    <p>Como reflexion final, este trabajo demuestra que la accesibilidad no debe agregarse al final del proyecto. Desde la estructura semantica, el teclado, el foco, los mensajes de error y los atributos ARIA, cada decision influye en que el sistema sea mas usable, profesional e inclusivo.</p>
  </section>
</body>
</html>
"""
    HTML_PATH.write_text(html, encoding="utf-8")
    print(HTML_PATH)


if __name__ == "__main__":
    build_document()
    build_html()
