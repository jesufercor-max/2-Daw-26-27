// 1. Agrega una función al prototipo de un objeto

class Persona{
    constructor(nombre,edad){
        this.nombre = nombre
        this.edad = edad 

        // 3. Define un método de instancia en un objeto

        // Metodo de instancia
        this.info=function(){
            console.log(this.nombre + " " + this.edad);
        }
    }
}

let jesus = new Persona("jesus", 20)
jesus.info()


// 2. Crea un objeto que herede de otro

class ogro extends Persona{

}

let ogro1 = new ogro("Paco", 19)
ogro1.info()


// 4. Haz uso de get y set en un objeto

class Vehiculo{
    constructor(marca, nombre){
        this.marca = marca
        this.nombre = nombre

        this.info=function(){
            console.log("Nombre del Vehiculo: " + this.nombre + " Marca: " + this.marca)
        }
    }

    //Get
    constructor get(marca)
    //Set
}






// 6. Crea una clase abstracta







// 7. Utiliza polimorfismo en dos clases diferentes







// 8. Implementa un Mixin







// 9. Crea un Singleton







// 10. Desarrolla un Proxy
