
const formulario = document.getElementById("formulario-distancia");
const resultado = document.getElementById("resultado-distancia");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener los nombres
    const nombre1 = document.getElementById("nombre1").value.trim();
    const nombre2 = document.getElementById("nombre2").value.trim();

    // Obtener las coordenadas
    const x1 = Number(document.getElementById("x1").value);
    const y1 = Number(document.getElementById("y1").value);

    const x2 = Number(document.getElementById("x2").value);
    const y2 = Number(document.getElementById("y2").value);

    // Calcular la distancia
    const distancia = Math.sqrt(
        Math.pow(x2 - x1, 2) +
        Math.pow(y2 - y1, 2)
    );

    // Formatear el resultado
    const distanciaFinal = new Intl.NumberFormat("es-CO", {
        maximumFractionDigits: 2
    }).format(distancia);

    // Mostrar el resultado
    resultado.innerHTML = `
        <h3>¡Cálculo completado!</h3>

        La distancia entre <strong>${nombre1}</strong>
        y <strong>${nombre2}</strong> es de:

        <h2>${distanciaFinal} unidades</h2>

        <p>
            Coordenadas de ${nombre1}: (${x1}, ${y1})<br>
            Coordenadas de ${nombre2}: (${x2}, ${y2})
        </p>
    `;

    resultado.style.display = "block";

});
