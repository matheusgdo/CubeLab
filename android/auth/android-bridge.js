(() => {
  let port, waiting, timer
  window.addEventListener('message', event => {
    if (port || event.data !== 'CubeLab.Android.1' || event.ports.length !== 1) return
    port = event.ports[0]
    port.start()
    clearTimeout(timer)
    if (waiting) port.postMessage(waiting)
    waiting = null
  })
  window.cubeNative = (op, value = '') => {
    const message = JSON.stringify({op, value})
    if (port) return port.postMessage(message)
    if (waiting) return
    waiting = message
    timer = setTimeout(() => {
      waiting = null
      cubeNote('Conexão com o Android indisponível. Feche e abra o CubeLab novamente.','bad')
    }, 4000)
  }
})()
