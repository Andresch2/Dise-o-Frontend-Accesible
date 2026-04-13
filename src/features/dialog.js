function renderDialogDetails(dialogTitle, dialogDescription, dialogDetails, course) {
  dialogTitle.textContent = course.name
  dialogDescription.textContent = course.summary
  dialogDetails.innerHTML = `
    <div>
      <dt>Area</dt>
      <dd>${course.area}</dd>
    </div>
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
    <div>
      <dt>Cupos</dt>
      <dd>${course.seats}</dd>
    </div>
  `
}

function keepFocusInsideDialog(dialog, event) {
  if (event.key !== 'Tab') {
    return
  }

  // Mantiene el foco dentro del modal mientras esta abierto.
  const focusableSelector =
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  const focusableElements = [...dialog.querySelectorAll(focusableSelector)]
  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  if (!firstElement || !lastElement) {
    return
  }

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault()
    lastElement.focus()
  }

  if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault()
    firstElement.focus()
  }
}

export function setupCourseDialog({ courses, announce }) {
  const dialogShell = document.querySelector('#dialog-shell')
  const dialog = document.querySelector('#course-dialog')
  const dialogTitle = document.querySelector('#dialog-title')
  const dialogDescription = document.querySelector('#dialog-description')
  const dialogDetails = document.querySelector('#dialog-details')
  const closeDialogButton = document.querySelector('#close-dialog')
  const confirmDialogButton = document.querySelector('#confirm-dialog')
  const detailsButtons = [...document.querySelectorAll('.details-button')]
  const pageRoot = document.querySelector('#page-root')

  if (!dialogShell || !dialog || !dialogTitle || !dialogDescription || !dialogDetails || !pageRoot) {
    return
  }

  let lastFocusedElement = null

  function openDialog(courseId) {
    const course = courses.find((item) => item.id === courseId)

    if (!course) {
      return
    }

    lastFocusedElement = document.activeElement
    renderDialogDetails(dialogTitle, dialogDescription, dialogDetails, course)
    dialogShell.hidden = false
    document.body.classList.add('modal-open')
    pageRoot.inert = true
    // El foco entra al dialogo para que el lector de pantalla anuncie el contexto nuevo.
    dialog.focus()
    announce(`Se abrio el detalle del curso ${course.name}.`)
  }

  function closeDialog() {
    dialogShell.hidden = true
    document.body.classList.remove('modal-open')
    pageRoot.inert = false

    // Devuelve el foco al control que abrio el modal para no perder contexto.
    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus()
    }

    announce('Se cerro el detalle del curso.')
  }

  detailsButtons.forEach((button) => {
    button.addEventListener('click', () => {
      openDialog(button.dataset.courseId)
    })
  })

  closeDialogButton?.addEventListener('click', closeDialog)
  confirmDialogButton?.addEventListener('click', closeDialog)

  dialogShell.addEventListener('click', (event) => {
    const target = event.target

    if (target instanceof HTMLElement && target.dataset.closeDialog === 'true') {
      closeDialog()
    }
  })

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeDialog()
      return
    }

    keepFocusInsideDialog(dialog, event)
  })
}
