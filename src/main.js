import './style.css'
import { alerts, courses, upcomingTasks } from './data/content.js'
import { setupCourseDialog } from './features/dialog.js'
import { setupSupportForm } from './features/supportForm.js'
import { setupTabs } from './features/tabs.js'
import { renderApp } from './ui/renderApp.js'
import { createAnnouncer } from './utils/announce.js'

const app = document.querySelector('#app')

// Renderiza primero la interfaz y luego conecta los comportamientos accesibles.
app.innerHTML = renderApp({
  courses,
  upcomingTasks,
  alerts,
})

const announce = createAnnouncer(document.querySelector('#live-region'))

// Cada comportamiento queda aislado para que sea mas facil de explicar y mantener.
setupTabs()
setupCourseDialog({ courses, announce })
setupSupportForm({ announce })
