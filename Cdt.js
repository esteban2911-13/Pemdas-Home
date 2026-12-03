
const formularioTiempos = document.getElementById("formulario-tiempos");
const resultadoTiempo = document.getElementById("resultado-tiempo");

formularioTiempos.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener nombres
    const evento1 = document.getElementById("evento1").value.trim();
    const evento2 = document.getElementById("evento2").value.trim();

    // Obtener fechas
    const fecha1 = new Date(document.getElementById("fecha1").value);
    const fecha2 = new Date(document.getElementById("fecha2").value);

    // Calcular diferencia en milisegundos
    const diferencia = Math.abs(fecha2.getTime() - fecha1.getTime());

    // Convertir a segundos
    let segundosTotales = Math.floor(diferencia / 1000);

    // Calcular días, horas, minutos y segundos
    const dias = Math.floor(segundosTotales / 86400);
    segundosTotales %= 86400;

    const horas = Math.floor(segundosTotales / 3600);
    segundosTotales %= 3600;

    const minutos = Math.floor(segundosTotales / 60);
    const segundos = segundosTotales % 60;

    // Construir el resultado
    const partes = [];

    if (dias > 0) partes.push(`${dias} días`);
    if (horas > 0) partes.push(`${horas} horas`);
    if (minutos > 0) partes.push(`${minutos} minutos`);
    if (segundos > 0) partes.push(`${segundos} segundos`);

    if (partes.length === 0) {
        partes.push("0 segundos");
    }

    // Mostrar resultado
    resultadoTiempo.replaceChildren();

    const titulo = document.createElement("h3");
    titulo.textContent = "¡Cálculo completado!";

    const mensaje = document.createElement("p");
    mensaje.textContent =
        `Entre ${evento1} y ${evento2} transcurrieron:`;

    const valor = document.createElement("h2");
    valor.textContent = partes.join(", ");

    resultadoTiempo.append(titulo, mensaje, valor);
    resultadoTiempo.style.display = "block";

});
