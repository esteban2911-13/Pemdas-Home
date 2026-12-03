const mascota = document.getElementById("mascota");

const pupilas = document.querySelectorAll(".pupil");

window.addEventListener("pointermove", (event) => {

    const rect = mascota.getBoundingClientRect();

    const ojos = [
        { x: 0.215, y: 0.18 },
        { x: 0.82, y: 0.18 }
    ];

    ojos.forEach((ojo, index) => {

        const centroX = rect.left + rect.width * ojo.x;
        const centroY = rect.top + rect.height * ojo.y;

        let dx = event.clientX - centroX;
        let dy = event.clientY - centroY;

        const distancia = Math.sqrt(dx * dx + dy * dy);

        const maxMovimiento = rect.width * 0.018;

        if (distancia > 0) {
            dx = (dx / distancia) * maxMovimiento;
            dy = (dy / distancia) * maxMovimiento;
        }

        pupilas[index].style.setProperty("--dx", dx + "px");
        pupilas[index].style.setProperty("--dy", dy + "px");

    });

});