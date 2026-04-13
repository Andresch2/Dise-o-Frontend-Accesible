function getNextTabIndex(index, total, direction) {
  return direction === 'next' ? (index + 1) % total : (index - 1 + total) % total
}

export function setupTabs() {
  const tabButtons = [...document.querySelectorAll('[role="tab"]')]
  const tabPanels = [...document.querySelectorAll('[role="tabpanel"]')]

  if (tabButtons.length === 0 || tabPanels.length === 0) {
    return
  }

  function activateTab(nextTab, moveFocus = true) {
    // Actualiza el estado ARIA y deja solo la tab activa en el flujo de tabulacion.
    tabButtons.forEach((button) => {
      const isSelected = button === nextTab
      button.setAttribute('aria-selected', isSelected)
      button.tabIndex = isSelected ? 0 : -1
    })

    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== nextTab.getAttribute('aria-controls')
    })

    if (moveFocus) {
      nextTab.focus()
    }
  }

  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => activateTab(button, false))

    // Sigue el patron recomendado para tabs accesibles en WAI-ARIA.
    button.addEventListener('keydown', (event) => {
      const isPreviousKey = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
      const isNextKey = event.key === 'ArrowRight' || event.key === 'ArrowDown'

      if (!isPreviousKey && !isNextKey && event.key !== 'Home' && event.key !== 'End') {
        return
      }

      event.preventDefault()

      if (event.key === 'Home') {
        activateTab(tabButtons[0])
        return
      }

      if (event.key === 'End') {
        activateTab(tabButtons[tabButtons.length - 1])
        return
      }

      const nextIndex = getNextTabIndex(
        index,
        tabButtons.length,
        isNextKey ? 'next' : 'previous',
      )

      activateTab(tabButtons[nextIndex])
    })
  })
}
