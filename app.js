let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo= 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numerodeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
   
    if (numerodeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste, el número en ${intentos} ${intentos == 1 ? 'vez' : 'veces' }`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numerodeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El número secreto es menor'); 
        } else {
            asignarTextoElemento('p','El numero secreto es mayor');
        }  
        intentos++
        limpiarCaja();

    }
    return;
}
function limpiarCaja () {
    let valorCaja = document.querySelector('#valorUsuario').value = '';
    //valorCaja.value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; 
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // Si ya sorteamos todos los numero
    if(listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');
    } else {
    //si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }  
    }    
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}


function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja();
    //Indicar Mensaje de Intervalo de Numeros
    //Generar el numero Aliatorio
    //Inicializar numero de Intentos
    condicionesIniciales();
    //desHabiliar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();