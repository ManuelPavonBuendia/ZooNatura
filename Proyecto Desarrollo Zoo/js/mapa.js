function mostrar(texto) {
    document.getElementById('texto').innerText = texto;
    document.getElementById('popup').style.display = 'block';
}
function cerrar() {
    document.getElementById('popup').style.display = 'none';
}