document.addEventListener('DOMContentLoaded', () => {
  const botonTema = document.querySelector('#cambiartema');
  if (!botonTema) return;

  const temaGuardado = localStorage.getItem('tema-bootstrap') || 'light';
  document.documentElement.setAttribute('data-bs-theme', temaGuardado);
  actualizarTexto(botonTema);

  botonTema.addEventListener('click', () => {
    const temaActual = document.documentElement.getAttribute('data-bs-theme');
    const nuevoTema = temaActual === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-bs-theme', nuevoTema);
    localStorage.setItem('tema-bootstrap', nuevoTema);
    actualizarTexto(botonTema);
  });
});

function actualizarTexto(boton) {
  const tema = document.documentElement.getAttribute('data-bs-theme');
  boton.textContent = tema === 'light' ? 'Modo oscuro' : 'Modo claro';
}
