function aleatorio() {
    let numero = Math.floor(Math.random() * 100) + 1;
    return numero;
    //console.log(numero);
}

let aleatorios = [];
function generarAleatorio() {

    let numeroAleatorio = recuperarInt("txtAleatorio");

    if (isNaN(numeroAleatorio)) {
        alert("Debe ingresar un número");
        return;
    }

    if (numeroAleatorio < 5 || numeroAleatorio > 20) {
        alert("El número debe estar entre 5 y 20");
        return;
    }

    aleatorios = [];

    for (let i = 0; i < numeroAleatorio; i++) {
        console.log(i);
        aleatorios.push(aleatorio());
    }
    mostrarResultados(aleatorios);
}

function mostrarResultados(arregloNumeros) {
    let componenteTabla = document.getElementById("divTabla");
    let tabla =
        "<table border='1' align='center'>"
        + "<tr>"
        + "<th>Índice</th>"
        + "<th>Número Aleatorio</th>"
        + "</tr>";

    for (let i = 0; i < arregloNumeros.length; i++) {
        tabla +=
            "<tr>"
            + "<td align='center'>" + i + "</td>"
            + "<td align='center'>" + arregloNumeros[i] + "</td>"
            + "</tr>";
    }
    tabla += "</table>";
    componenteTabla.innerHTML = tabla;
    console.log(arregloNumeros);
}