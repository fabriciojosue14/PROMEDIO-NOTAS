const boton = document.getElementById("btnCalcular");

boton.addEventListener("click", calcularPromedio);

function calcularPromedio(){

    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    let nota3 = parseFloat(document.getElementById("nota3").value);

    // Validar campos vacíos
    if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3)){
        alert("Por favor complete todas las notas.");
        return;
    }

    // Validar rango
    if(
        nota1 < 0 || nota1 > 100 ||
        nota2 < 0 || nota2 > 100 ||
        nota3 < 0 || nota3 > 100
    ){
        alert("Las notas deben estar entre 0 y 100.");
        return;
    }

    let promedio = (nota1 + nota2 + nota3) / 3;

    let estado = "";
    let clase = "";

    if(promedio >= 60){
        estado = "✅ APROBADO";
        clase = "aprobado";
    }else{
        estado = "❌ REPROBADO";
        clase = "reprobado";
    }

    const resultado = document.getElementById("resultado");

    resultado.classList.remove("oculto");
    resultado.classList.remove("aprobado");
    resultado.classList.remove("reprobado");

    resultado.classList.add(clase);

    document.getElementById("promedioTexto").innerHTML =
        `Promedio: ${promedio.toFixed(2)}`;

    document.getElementById("estadoTexto").innerHTML =
        `Estado: ${estado}`;
}