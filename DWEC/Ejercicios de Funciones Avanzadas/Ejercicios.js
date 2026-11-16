// 1. Crea una función que retorne a otra función

function devolverSaludo(saludar, nombre){
    saludar(nombre)
}

function saludar(nombre){
    alert("Hola " + nombre)
}

devolverSaludo(saludar, "Jesus")


// 2. Implementa una función currificada que multiplique 3 números

function sumarCurry(a){
    return function(b){
        return function(c){
            return a + b + c
        }
    }
}

alert(sumarCurry(1)(2)(3))


// 3. Desarrolla una función recursiva que calcule la potencia de un número elevado a un exponente

function potencia(numeroBase, exponente){
    if (exponente === 0){
        return 1
    }

    return numeroBase*potencia(numeroBase, exponente - 1);
}

alert (potencia(2,5))


// 4. Crea una función createCounter() que reciba un valor inicial y retorne un objeto con métodos para increment(), decrement() y getValue(), utilizando un closure para mantener el estado

function createCounter(){
    let conteo=0
    return{
        incrementar: function(){
            conteo++
            alert("Incremento a " +conteo)
        },
        decrementar: function(){
            conteo--
            alert("Decrementa a " +conteo)
        },
        getvalue: function(){
            return alert("Voy por " + conteo)
        }
    }
}

const contador = createCounter()

contador.incrementar()
contador.decrementar()
contador.getvalue()

// 5. Crea una función sumManyTimes(multiplier, ...numbers) que primero sume todos los números (usando parámetros Rest) y luego multiplique el resultado por multiplier

function sumManyTimes(multiplier, ...numbers){
    let sumaTotal = numbers.reduce(function(cumulo,numero){
        return cumulo + numero
    }, 0)

    return sumaTotal * multiplier
}

alert(sumManyTimes(5, 2, 3, 4,7, 8))


// 6. Crea un Callback que se invoque con el resultado de la suma de todos los números que se le pasan a una función

// Función CallBack
function resultadoSuma(resultado){
    alert("El resultado de la suma es: " + resultado)
}

// Función principal Suma
function sumar(...numero){
    const callback = numero.pop(); 
    let sumatotal= numero.reduce(function(cadasuma,numeros){
        return cadasuma+numeros
    }, 0)
    
    callback(sumatotal)
}

sumar(5,6,7,8,9, resultadoSuma)


// 7. Desarrolla una función parcial


function crearCalle (nombreCalle, numero){
    return nombreCalle + ", " + numero + ".";
}

function dondeEstas(numero){
    return crearCalle("Calle amor ", numero);
}

alert (dondeEstas(34))


// 8. Implementa un ejemplo que haga uso de Spread

function sumarTresNumeros(a, b, c) {
  return a + b + c;
}

var numeros = [10, 10, 10];

// SIN spread (forma antigua)
var resultado1 = sumarTresNumeros(numeros[0], numeros[1], numeros[2]);

// CON spread (los tres puntos "abren" el array)
var resultado2 = sumarTresNumeros(...numeros); 

alert(resultado2); // 30
