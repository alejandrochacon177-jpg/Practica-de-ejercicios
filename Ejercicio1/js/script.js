const botonTema = document.querySelector('#cambiartema');
const temaGuardado = localStorage.getItem('tema-bootstrap') ||"light";

document.documentElement.setAttribute('data-bs-theme', temaGuardado);

botonTema.addEventListener('click', () => {
    const temaActual = document.documentElement.getAttribute('data-bs-theme');
    const nuevoTema = temaActual === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-bs-theme', nuevoTema);
    localStorage.setItem('tema-bootstrap', nuevoTema);
});

function actualizarTexto(){
    const tema = document.documentElement.getAttribute('data-bs-theme');
    botonTema.textContent = tema === 'light' ? 'Modo oscuro' : 'Modo claro';
}