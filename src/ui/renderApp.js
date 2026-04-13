function renderCourseCard(course) {
  return `
    <article class="course-card" aria-labelledby="course-title-${course.id}">
      <p class="eyebrow">${course.area}</p>
      <h3 id="course-title-${course.id}">${course.name}</h3>
      <dl class="course-meta">
        <div>
          <dt>Docente</dt>
          <dd>${course.teacher}</dd>
        </div>
        <div>
          <dt>Horario</dt>
          <dd>${course.schedule}</dd>
        </div>
        <div>
          <dt>Modalidad</dt>
          <dd>${course.mode}</dd>
        </div>
      </dl>
      <p>${course.summary}</p>
      <div class="course-footer">
        <span class="tag">${course.seats}</span>
        <button
          type="button"
          class="secondary-button details-button"
          data-course-id="${course.id}"
          aria-haspopup="dialog"
        >
          Ver detalle accesible
        </button>
      </div>
    </article>
  `
}

function renderList(items, tagName, className, label = '') {
  const ariaLabel = label ? ` aria-label="${label}"` : ''
  return `
    <${tagName} class="${className}"${ariaLabel}>
      ${items.map((item) => `<li>${item}</li>`).join('')}
    </${tagName}>
  `
}

// Reune el HTML semantico principal para mantener la vista separada de la logica.
export function renderApp({ courses, upcomingTasks, alerts }) {
  return `
    <!-- Skip link para saltar la navegacion repetitiva -->
    <a class="skip-link" href="#contenido-principal">Saltar al contenido principal</a>

    <div id="page-root" class="site-shell">
      <header class="site-header">
        <div class="brand-block">
          <p class="brand-kicker">Sistema academico</p>
          <h1>Campus Claro</h1>
          <p class="brand-copy">
            Modulo de gestion de cursos con enfasis en accesibilidad web y cumplimiento WCAG 2.1 AA.
          </p>
        </div>

        <nav aria-label="Navegacion principal">
          <ul class="nav-list">
            <li><a href="#resumen" aria-current="page">Resumen</a></li>
            <li><a href="#panel-cursos">Cursos</a></li>
            <li><a href="#solicitud">Solicitud</a></li>
            <li><a href="#verificacion">Verificacion</a></li>
          </ul>
        </nav>
      </header>

      <!-- tabindex=-1 permite mover el foco al contenido principal desde el skip link -->
      <main id="contenido-principal" tabindex="-1">
        <section class="hero panel" id="resumen" aria-labelledby="hero-title">
          <div class="hero-copy">
            <p class="eyebrow">Frontend accesible para ingenieria web</p>
            <h2 id="hero-title">Gestiona cursos, revisa alertas y envia solicitudes sin depender del mouse.</h2>
            <p class="hero-text">
              Esta interfaz demuestra HTML semantico, contraste alto, navegacion completa por teclado,
              componentes con WAI-ARIA, formulario accesible, texto alternativo y un diseno responsive.
            </p>

            <ul class="criteria-list" aria-label="Consideraciones de accesibilidad implementadas">
              <li>Skip link y foco visible</li>
              <li>Tabs con teclado y ARIA</li>
              <li>Formulario con errores descriptivos</li>
              <li>Modal accesible con Escape y foco controlado</li>
              <li>Estructura semantica y contraste AA</li>
            </ul>
          </div>

          <figure class="hero-figure">
            <img
              src="/course-hero.svg"
              width="560"
              height="420"
              alt="Ilustracion del tablero academico con cursos, tareas y recordatorios activos."
            />
            <figcaption>Vista conceptual del modulo academico accesible.</figcaption>
          </figure>
        </section>

        <section class="stats-grid" aria-label="Indicadores del modulo">
          <article class="stat-card panel">
            <p class="stat-value">6</p>
            <h2>criterios A11Y visibles</h2>
            <p>Incluye controles por teclado, ARIA, semantica, contraste, foco y formulario accesible.</p>
          </article>
          <article class="stat-card panel">
            <p class="stat-value">3</p>
            <h2>cursos destacados</h2>
            <p>Tarjetas legibles con botones accesibles y detalles ampliados en un dialogo modal.</p>
          </article>
          <article class="stat-card panel">
            <p class="stat-value">200%</p>
            <h2>texto escalable</h2>
            <p>El diseno conserva contenido y funcionalidad desde 320 px de ancho.</p>
          </article>
        </section>

        <div class="content-grid">
          <section class="panel" id="panel-cursos" aria-labelledby="courses-title">
            <div class="section-header">
              <div>
                <p class="eyebrow">Modulo principal</p>
                <h2 id="courses-title">Panel de gestion de cursos</h2>
              </div>
              <p class="section-copy">
                Usa <kbd>Tab</kbd> para desplazarte, <kbd>flechas</kbd> para cambiar de pestana y
                <kbd>Escape</kbd> para cerrar el detalle del curso.
              </p>
            </div>

            <div class="tabs">
            <div class="tab-list" role="tablist" aria-label="Secciones del panel academico">
              <!-- Las tabs se enlazan con sus paneles usando aria-controls -->
              <button
                type="button"
                id="tab-cursos"
                  class="tab-button"
                  role="tab"
                  aria-selected="true"
                  aria-controls="panel-cursos-tab"
                  tabindex="0"
                >
                  Cursos
                </button>
                <button
                  type="button"
                  id="tab-tareas"
                  class="tab-button"
                  role="tab"
                  aria-selected="false"
                  aria-controls="panel-tareas"
                  tabindex="-1"
                >
                  Tareas
                </button>
                <button
                  type="button"
                  id="tab-alertas"
                  class="tab-button"
                  role="tab"
                  aria-selected="false"
                  aria-controls="panel-alertas"
                  tabindex="-1"
                >
                  Alertas
                </button>
              </div>

              <section
                id="panel-cursos-tab"
                class="tab-panel"
                role="tabpanel"
                aria-labelledby="tab-cursos"
              >
                <div class="courses-grid">
                  ${courses.map(renderCourseCard).join('')}
                </div>
              </section>

              <section
                id="panel-tareas"
                class="tab-panel"
                role="tabpanel"
                aria-labelledby="tab-tareas"
                hidden
              >
                ${renderList(upcomingTasks, 'ol', 'check-list')}
              </section>

              <section
                id="panel-alertas"
                class="tab-panel"
                role="tabpanel"
                aria-labelledby="tab-alertas"
                hidden
              >
                ${renderList(alerts, 'ul', 'check-list', 'Alertas del sistema academico')}
              </section>
            </div>
          </section>

          <aside class="panel guidance-panel" aria-labelledby="guidance-title">
            <p class="eyebrow">Navegacion asistida</p>
            <h2 id="guidance-title">Como se demuestra la accesibilidad</h2>
            <ul class="guidance-list">
              <li><strong>Teclado:</strong> todos los botones, pestanas y el dialogo se operan sin mouse.</li>
              <li><strong>ARIA:</strong> se usan <code>role="tab"</code>, <code>aria-selected</code>, <code>aria-controls</code> y <code>role="dialog"</code>.</li>
              <li><strong>Foco:</strong> el enlace "Saltar al contenido" aparece al presionar Tab y el modal devuelve el foco al boton anterior.</li>
              <li><strong>Formulario:</strong> cada campo tiene <code>label</code>, ayuda contextual, mensajes de error y <code>aria-invalid</code>.</li>
              <li><strong>Responsive:</strong> las tarjetas se reorganizan sin perder informacion en pantallas pequenas.</li>
            </ul>
          </aside>
        </div>

        <div class="content-grid">
          <section class="panel" id="solicitud" aria-labelledby="request-title">
            <div class="section-header">
              <div>
                <p class="eyebrow">Formulario accesible</p>
                <h2 id="request-title">Solicitud de apoyo academico</h2>
              </div>
              <p class="section-copy">
                El formulario usa etiquetas asociadas, ayudas descriptivas, validacion clara y foco visible.
              </p>
            </div>

            <div id="form-summary" class="form-summary" role="alert" hidden></div>

            <!-- Formulario con labels, ayudas y zonas de error asociadas -->
            <form id="support-form" novalidate>
              <div class="field-grid">
                <div class="field">
                  <label for="programa">Programa academico</label>
                  <select id="programa" name="programa" aria-describedby="programa-ayuda programa-error">
                    <option value="">Selecciona una opcion</option>
                    <option value="Ingenieria de software">Ingenieria de software</option>
                    <option value="Analitica de datos">Analitica de datos</option>
                    <option value="Gestion TIC">Gestion TIC</option>
                  </select>
                  <p id="programa-ayuda" class="field-help">Este dato filtra los cursos y la mesa de apoyo.</p>
                  <p id="programa-error" class="field-error" hidden></p>
                </div>

                <div class="field">
                  <label for="semestre">Semestre</label>
                  <select id="semestre" name="semestre" aria-describedby="semestre-ayuda semestre-error">
                    <option value="">Selecciona una opcion</option>
                    <option value="5">Quinto semestre</option>
                    <option value="6">Sexto semestre</option>
                    <option value="7">Septimo semestre</option>
                    <option value="8">Octavo semestre</option>
                  </select>
                  <p id="semestre-ayuda" class="field-help">Usamos el semestre para priorizar la orientacion.</p>
                  <p id="semestre-error" class="field-error" hidden></p>
                </div>

                <div class="field">
                  <label for="correo">Correo institucional</label>
                  <input
                    id="correo"
                    name="correo"
                    type="email"
                    inputmode="email"
                    autocomplete="email"
                    placeholder="nombre@campus.edu.co"
                    aria-describedby="correo-ayuda correo-error"
                  />
                  <p id="correo-ayuda" class="field-help">Debe ser un correo con formato valido.</p>
                  <p id="correo-error" class="field-error" hidden></p>
                </div>

                <div class="field field-full">
                  <label for="motivo">Motivo de la solicitud</label>
                  <textarea
                    id="motivo"
                    name="motivo"
                    rows="5"
                    aria-describedby="motivo-ayuda motivo-error"
                    placeholder="Describe la dificultad o el apoyo academico que necesitas."
                  ></textarea>
                  <p id="motivo-ayuda" class="field-help">Explica si necesitas ajuste de horario, tutorias o revision de matricula.</p>
                  <p id="motivo-error" class="field-error" hidden></p>
                </div>
              </div>

              <div class="form-actions">
                <button type="submit" class="primary-button">Enviar solicitud</button>
                <button type="reset" class="secondary-button">Limpiar formulario</button>
              </div>
            </form>
          </section>

          <section class="panel verification-panel" id="verificacion" aria-labelledby="verification-title">
            <p class="eyebrow">Checklist de auditoria</p>
            <h2 id="verification-title">Puntos listos para Lighthouse, WAVE o Axe</h2>
            <ul class="check-list">
              <li>El documento usa <code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>aside</code> y <code>footer</code>.</li>
              <li>Los colores superan contraste minimo para texto normal y botones principales.</li>
              <li>La imagen principal tiene texto alternativo descriptivo.</li>
              <li>El dialogo anuncia titulo, descripcion y se cierra con <kbd>Escape</kbd>.</li>
              <li>Los mensajes del formulario se anuncian con <code>role="alert"</code> y la confirmacion usa <code>aria-live</code>.</li>
            </ul>

            <div class="status-card" aria-live="polite" aria-atomic="true">
              <h3>Estado del formulario</h3>
              <p id="submission-status">Aun no se ha enviado ninguna solicitud.</p>
            </div>
          </section>
        </div>
      </main>

      <footer class="site-footer">
        <p>Proyecto academico demostrativo sobre accesibilidad web A11Y.</p>
        <p>WCAG 2.1 AA · HTML semantico · Navegacion por teclado · WAI-ARIA</p>
      </footer>
    </div>

    <div id="dialog-shell" class="dialog-shell" hidden>
      <div class="dialog-backdrop" data-close-dialog="true"></div>
      <!-- Dialogo modal accesible con nombre y descripcion anunciables -->
      <section
        id="course-dialog"
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
        tabindex="-1"
      >
        <button type="button" class="icon-button" id="close-dialog" aria-label="Cerrar detalle del curso">
          <span aria-hidden="true">×</span>
        </button>
        <p class="eyebrow">Detalle del curso</p>
        <h2 id="dialog-title">Curso seleccionado</h2>
        <p id="dialog-description"></p>
        <dl class="dialog-details" id="dialog-details"></dl>
        <button type="button" class="primary-button" id="confirm-dialog">
          Entendido
        </button>
      </section>
    </div>

    <div id="live-region" class="sr-only" aria-live="polite" aria-atomic="true"></div>
  `
}
