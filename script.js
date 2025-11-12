const botonFondo = document.getElementById("botonFondo");
const botonLetra = document.getElementById("botonLetra");


const coloresFondo = ["lightcoral", "lightgreen", "lightyellow", "lightpink", "lightcyan", "lavender", "#f0e68c", "#ffe4e1"];
const coloresLetra = ["#111827", "#ffffff", "#2b2b2b", "#0b3d91", "#4b0082", "#006400", "#8b0000", "#003366"];


botonFondo.addEventListener("click", () => {
    const colorAleatorio = coloresFondo[Math.floor(Math.random() * coloresFondo.length)];
    document.body.style.backgroundColor = colorAleatorio;
    
    botonFondo.textContent = `Fondo: ${colorAleatorio}`;});


botonLetra.addEventListener("click", () => {
    const colorLetra = coloresLetra[Math.floor(Math.random() * coloresLetra.length)];
    document.body.style.color = colorLetra;
    botonLetra.textContent = `Letra: ${colorLetra}`;});