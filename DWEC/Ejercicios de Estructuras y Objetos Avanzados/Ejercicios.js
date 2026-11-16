// 1. Utiliza map, filter y reduce para crear un ejemplo diferente al de la lección
let pares = [0,2,4,6,8,10]

// --- MAP ---
// Pasa por cada elemento (numero) y lo multiplica por 4
let resultadoMap = pares.map(function(numero) {
    return numero * 4;
});
alert("Resultado Map: " + resultadoMap); // Muestra: 0,8,16,24,32,40


// --- FILTER ---
// Pasa por cada elemento (numero) y solo deja los mayores que 4
let mayorQue4 = pares.filter(function(numero) {
    return numero > 4;
});
alert("Resultado Filter (Mayores que 4): " + mayorQue4); // Muestra: 6,8,10


// --- REDUCE ---
// Suma todos los números del array para obtener un único total
let sumaTotal = pares.reduce(function(acumulador, numero) {
    return acumulador + numero;
}, 0); // El 0 es el valor inicial
alert("Resultado Reduce (Suma total): " + sumaTotal); // Muestra: 30



// 2. Dado un array de números, crea uno nuevo con dichos números elevados al cubo y filtra sólo los números pares
let numeros = [1,2,3,4,5,6,7,8,9,10]

let mapAlCubo = numeros.map(function(numero){
    return Math.pow(3,numero)
})
alert(mapAlCubo)

let filtroPares = numeros.filter(function(numero){
    return numero%2===0
})
alert(filtroPares)



// 3. Utiliza flat y flatMap para crear un ejemplo diferente al de la lección
var numerosCaja = [1, [2, [3, 4]]];

// Si no pones nada, solo rompe el primer nivel: [1, 2, [3, 4]]
alert(numerosCaja.flat()); 

// Si le pones un 2, rompe dos niveles de corchetes: [1, 2, 3, 4]
alert(numerosCaja.flat(2)); 

var frases = ["Hola mundo", "Me gusta JS"];

var palabrasConFlatMap = frases.flatMap(function(frase) {
  return frase.split(" ");
});

alert(palabrasConFlatMap);
// Resultado limpio (Array plano): ["Hola", "mundo", "Me", "gusta", "JS"]



// 4. Ordena un array de números de mayor a menor
let numeros1 = [1,2,3,4,5,6]

let ordenMayorAmenor = numeros1.sort(function(numero){
    return Math.max(numero)
})
alert(ordenMayorAmenor)



// 5. Dados dos sets, encuentra la unión, intersección y diferencia de ellos
let pares3 = new Set ([0,2,4,6,8,11])
let impares = new Set ([1,3,5,7,9,11])

// union
let union = new Set ([...pares3, ...impares])
alert([...union])

// interseccion
let interseccion = new Set(
    [...pares3].filter(function(numero) {
        return impares.has(numero);
    })
)
alert([...interseccion])

// direfencia
let diferencia = new Set(
    [...pares3].filter(function(numero) {
        return !impares.has(numero);
    })
)
alert([...diferencia])

// 6. Itera los resultados del ejercicio anterior

// Iterar la Union de los sets
for (const numero of union){
    console.log (numero)
}

// Iterar la Intersccion de los sets (Numero que se repite)
for (const numeroRepetido of interseccion){
    console.log("Numero repetido: " + numeroRepetido)
}

// Iterar la Diferencia de los sets (Numero diferente)
for (const numeroDiferente of diferencia){
    console.log ("Número diferente: " + numeroDiferente)
}


// 7. Crea un mapa que almacene información se usuarios (nombre, edad y email) e itera los datos
const usuarios = new Map()

usuarios.set(1,{nombre:"Jesus" , edad:25 , correo:"jesufercor@gmail.com"})
usuarios.set(2,{nombre:"Rosa" , edad:23 , correo:"larosidesevilla@gmail.com"})
usuarios.set(3,{nombre:"Pepe" , edad:12 , correo:"peeperamos@gmail.com"})

for (const [id, datos] of usuarios){
    console.table(datos)
}


// 8. Dado el mapa anterior, crea un array con los nombres
const arrayNombres = []
for (const[id, datos] of usuarios){
    arrayNombres.push(datos.nombre)
}

console.log(arrayNombres)

// 9. Dado el mapa anterior, obtén un array con los email de los usuarios mayores de edad y transfórmalo a un set
const arrayEmail = []
for(const[id,datos] of usuarios){
    if (datos.edad>18){
        arrayEmail.push(datos.correo)
    }
}

console.log(arrayEmail)

const setEmail = new Set (arrayEmail)

console.log(setEmail)


// 10. Transforma el mapa en un objeto, a continuación, transforma el objeto en un mapa con clave el email de cada usuario y como valor todos los datos del usuario

// de Mapa a Objeto
const objetoMapa = Object.fromEntries(usuarios)
console.log(objetoMapa)

// De Objeto a Mapa
const mapaPorEmail = new Map();

for (const datos of Object.values(objetoMapa)) {
    mapaPorEmail.set(datos.correo, datos);
}

console.log(mapaPorEmail);



