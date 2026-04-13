function createFields() {
  // Define reglas de validacion y referencias a cada campo del formulario.
  return {
    programa: {
      input: document.querySelector('#programa'),
      error: document.querySelector('#programa-error'),
      label: 'Programa academico',
      validate: (value) => (!value ? 'Selecciona un programa academico.' : ''),
    },
    semestre: {
      input: document.querySelector('#semestre'),
      error: document.querySelector('#semestre-error'),
      label: 'Semestre',
      validate: (value) => (!value ? 'Selecciona un semestre.' : ''),
    },
    correo: {
      input: document.querySelector('#correo'),
      error: document.querySelector('#correo-error'),
      label: 'Correo institucional',
      validate: (value) => {
        if (!value.trim()) {
          return 'Ingresa tu correo institucional.'
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailPattern.test(value) ? '' : 'Ingresa un correo con formato valido.'
      },
    },
    motivo: {
      input: document.querySelector('#motivo'),
      error: document.querySelector('#motivo-error'),
      label: 'Motivo de la solicitud',
      validate: (value) =>
        value.trim().length >= 20 ? '' : 'Describe el motivo con al menos 20 caracteres.',
    },
  }
}

function clearFieldState(fields, formSummary) {
  Object.values(fields).forEach(({ input, error }) => {
    input?.removeAttribute('aria-invalid')

    if (error) {
      error.hidden = true
      error.textContent = ''
    }
  })

  formSummary.hidden = true
  formSummary.innerHTML = ''
}

function showFieldError(fields, fieldName, message) {
  const field = fields[fieldName]

  field.input?.setAttribute('aria-invalid', 'true')

  if (field.error) {
    field.error.hidden = false
    field.error.textContent = message
  }
}

export function setupSupportForm({ announce }) {
  const supportForm = document.querySelector('#support-form')
  const formSummary = document.querySelector('#form-summary')
  const submissionStatus = document.querySelector('#submission-status')

  if (!supportForm || !formSummary || !submissionStatus) {
    return
  }

  const fields = createFields()

  supportForm.addEventListener('submit', (event) => {
    event.preventDefault()
    clearFieldState(fields, formSummary)

    const errors = Object.entries(fields)
      .map(([name, config]) => ({
        name,
        label: config.label,
        message: config.validate(config.input.value),
      }))
      .filter((item) => item.message)

    if (errors.length > 0) {
      errors.forEach(({ name, message }) => showFieldError(fields, name, message))

      // Resume todos los errores en una sola zona para teclado y lector de pantalla.
      formSummary.hidden = false
      formSummary.innerHTML = `
        <p><strong>No fue posible enviar la solicitud.</strong> Corrige los siguientes campos:</p>
        <ul>
          ${errors.map(({ label, message }) => `<li><strong>${label}:</strong> ${message}</li>`).join('')}
        </ul>
      `

      // Lleva el foco al primer error para orientar al usuario por teclado o lector.
      fields[errors[0].name].input.focus()
      announce('El formulario tiene errores. Revisa los campos marcados.')
      return
    }

    const program = fields.programa.input.value
    const semester = fields.semestre.input.value
    submissionStatus.textContent = `Solicitud enviada para ${program}, semestre ${semester}. Te responderemos al correo registrado.`
    supportForm.reset()
    announce('La solicitud academica se envio correctamente.')
  })

  supportForm.addEventListener('reset', () => {
    window.setTimeout(() => {
      clearFieldState(fields, formSummary)
      submissionStatus.textContent =
        'El formulario fue limpiado. Aun no se ha enviado ninguna solicitud.'
      announce('Se limpio el formulario.')
    }, 0)
  })

  Object.values(fields).forEach(({ input, error, validate }) => {
    input.addEventListener('blur', () => {
      const message = validate(input.value)

      if (!message) {
        input.removeAttribute('aria-invalid')
        error.hidden = true
        error.textContent = ''
        return
      }

      input.setAttribute('aria-invalid', 'true')
      error.hidden = false
      error.textContent = message
    })

    // Si el usuario corrige el campo, el error desaparece sin esperar un nuevo envio.
    input.addEventListener('input', () => {
      if (!input.hasAttribute('aria-invalid')) {
        return
      }

      const message = validate(input.value)

      if (!message) {
        input.removeAttribute('aria-invalid')
        error.hidden = true
        error.textContent = ''
      }
    })
  })
}
