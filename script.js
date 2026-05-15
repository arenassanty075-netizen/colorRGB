const Rojo = document.getElementById("rojo")
const Verde = document.getElementById("verde")
const Azul  = document.getElementById("azul")

const textoRojo = document.getElementById("texto-rojo")
const textoVerde = document.getElementById("texto-verde")
const textoAzul = document.getElementById("texto-azul")

function actualizarColor(){
   const valorRojo = Rojo.value
   const valorVerde = Verde.value
   const valorAzul = Azul.value

    textoRojo.textContent = valorRojo
    textoVerde.textContent = valorVerde
    textoAzul.textContent = valorAzul

    const colorRgb = `rgb(${valorRojo},${valorVerde},${valorAzul})`;
    
    document.body.style.backgroundColor = colorRgb
    
}

Rojo.addEventListener("input" , actualizarColor)
Verde.addEventListener("input",actualizarColor)
Azul.addEventListener("input",actualizarColor)

actualizarColor()
