// Direcciones públicas del backend, en orden de preferencia.
// Si la primera falla (por ejemplo, porque ngrok llegó a su límite), la página prueba
// la siguiente automáticamente. Sin "/" final y sin "/api".
// Las direcciones que contengan "TU-" se ignoran, así puedes empezar con una sola.
window.CONFIG = {
  API_URLS: [
    'https://enjoyment-unwarlike-pastime.ngrok-free.dev',
    'https://servidor.shares.zrok.io'
  ],
  MAX_LADO_PX: 2000,     // las fotos se reducen a este tamaño antes de enviarse
  CALIDAD_JPEG: 0.82
};
