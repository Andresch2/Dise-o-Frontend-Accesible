// Centraliza los mensajes anunciados a lectores de pantalla con aria-live.
export function createAnnouncer(liveRegion) {
  return (message) => {
    if (!liveRegion) {
      return
    }

    liveRegion.textContent = ''

    // Reinicia y vuelve a escribir el mensaje para forzar el anuncio.
    window.setTimeout(() => {
      liveRegion.textContent = message
    }, 50)
  }
}
