/* let b1 = document.getElementById("b1")
let b2 = document.getElementById("b2")
let b3 = document.getElementById("b3")
let b4 = document.getElementById("b4")
let b5 = document.getElementById("b5")
let b6 = document.getElementById("b6")
let b7 = document.getElementById("b7")
let b8 = document.getElementById("b8")
let b9 = document.getElementById("b9")
let b0 = document.getElementById("b0")
 */

let resultado = document.getElementById("resultado")
let prm1


let botones = document.getElementsByTagName("button")
for (const key in botones) {
    if (Object.hasOwnProperty.call(botones, key)){
    const boton = botones[key];
    if (boton.className != "operadores"){
        boton.addEventListener("click", pintar)
    }else
        boton.addEventListener("click", pintar2)        
    }   
    
}

function pintar(e){
    console.log(e.target.innerText)
    resultado.value += e.target.innerText
}

function pintar2(e) {
    let texto = e.target.innerText
 
    if (texto == "=") {
        igual()
    } else if (texto == "Ce") {
        limpiar()
    } else {
        // Guarda el primer número y la operación elegida
        prm1 = resultado.value
        operacion = texto
        resultado.value = ""
    }
}

function igual() {
    let prm2 = resultado.value
 
    if (operacion == "+") {
        resultado.value = parseFloat(prm1) + parseFloat(prm2)
    } else if (operacion == "-") {
        resultado.value = parseFloat(prm1) - parseFloat(prm2)
    } else if (operacion == "x") {
        resultado.value = parseFloat(prm1) * parseFloat(prm2)
    } else if (operacion == "/") {
        if (prm2 == "0") {
            resultado.value = "Error: no se puede dividir entre 0"
        } else {
            resultado.value = parseFloat(prm1) / parseFloat(prm2)
        }
    }
}

function limpiar() {
    resultado.value = ""
    prm1 = ""
    operacion = ""
}