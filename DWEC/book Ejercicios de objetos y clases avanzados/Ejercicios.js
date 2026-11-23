// 1. Agrega una función al prototipo de un objeto

class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre
        this.edad = edad

        // 3. Define un método de instancia en un objeto

        // Metodo de instancia
        this.info = function () {
            console.log(this.nombre + " " + this.edad);
        }
    }
}

let jesus = new Persona("jesus", 20)
jesus.info()


// 2. Crea un objeto que herede de otro

class ogro extends Persona {

}

let ogro1 = new ogro("Paco", 19)
ogro1.info()


// 4. Haz uso de get y set en un objeto

class Vehiculo {
    constructor(marca, nombre) {
        this.marca = marca
        this.nombre = nombre

        this.info = function () {
            console.log("Nombre del Vehiculo: " + this.nombre + " Marca: " + this.marca)
        }
    }

    //Get
    get marca() {
        return this._marca
    }

    get nombre() {
        return this._nombre
    }

    //Set
    set marca(nuevaMarca) {
        this._marca = nuevaMarca
    }

    set nombre(nuevoNombre) {
        this._nombre = nuevoNombre
    }
}

const coche = new Vehiculo("Opel", "Astra")
console.log(coche.marca)
coche.marca = "Ford"
coche.info()


// 6. Crea una clase abstracta

// 6. Crea una clase abstracta

class Figura {
    constructor(color) {
        if (new.target === Figura) {
            throw new Error("No se puede instanciar la clase abstracta Figura directamente.");
        }
        this.color = color;
    }

    // Método "abstracto" que las subclases deben sobrescribir
    calcularArea() {
        throw new Error("El método 'calcularArea()' debe ser implementado por la subclase.");
    }

    // Método común heredable
    describir() {
        return `Figura de color ${this.color} con área ${this.calcularArea()}`;
    }
}

class Rectangulo extends Figura {
    constructor(color, ancho, alto) {
        super(color);
        this.ancho = ancho;
        this.alto = alto;
    }

    calcularArea() {
        return this.ancho * this.alto;
    }
}

// Uso:
// const f = new Figura("rojo"); // ❌ Error: No se puede instanciar...
const rect = new Rectangulo("azul", 5, 4);
console.log(rect.describir()); // ✅ "Figura de color azul con área 20"


// 7. Utiliza polimorfismo en dos clases diferentes

// 7. Polimorfismo

// Clase base opcional (útil para compartir estructura común)
class Vehiculo1 {
    constructor(marca) {
        this.marca = marca;
    }

    arrancar() {
        console.log("Iniciando vehículo...");
    }
}

// Clase 1: implementa arrancar() a su manera
class Coche extends Vehiculo1 {
    arrancar() {
        console.log(`${this.marca}: Arrancando motor`);
    }
}

// Clase 2: implementa el mismo método arrancar() de forma distinta
class Bicicleta extends Vehiculo1 {
    arrancar() {
        console.log(`${this.marca}: Empezando a pedalear`);
    }
}

// Función externa polimórfica: no le importa qué clase recibe,
// solo confía en que el objeto tenga el método arrancar()
function iniciarViaje(vehiculo) {
    vehiculo.arrancar();
}

// Uso:
const miCoche = new Coche("Toyota");
const miBici = new Bicicleta("Orbea");

iniciarViaje(miCoche); // "Toyota: Arrancando motor"
iniciarViaje(miBici);  // "Orbea: Empezando a pedalear"


// 8. Implementa un Mixin

// 8. Mixin

// 1. Mixins como objetos literales con métodos reutilizables
const volador = {
    volar() {
        console.log(`${this.nombre} está volando por los cielos.`);
    },
    aterrizar() {
        console.log(`${this.nombre} ha aterrizado.`);
    }
};

const nadador = {
    nadar() {
        console.log(`${this.nombre} está nadando en el agua.`);
    }
};

// Clases independientes (sin relación de herencia entre ellas)
class Pajaro {
    constructor(nombre) {
        this.nombre = nombre;
    }
}

class Pato {
    constructor(nombre) {
        this.nombre = nombre;
    }
}

class Avion {
    constructor(nombre) {
        this.nombre = nombre;
    }
}

// 2. Inyectar los mixins en el prototipo de cada clase con Object.assign
Object.assign(Pajaro.prototype, volador);
Object.assign(Pato.prototype, volador, nadador); // Un pato puede usar varios mixins a la vez
Object.assign(Avion.prototype, volador);

// Uso:
const aguila = new Pajaro("Águila");
aguila.volar(); // "Águila está volando por los cielos."

const patoLucas = new Pato("Lucas");
patoLucas.volar(); // "Lucas está volando por los cielos."
patoLucas.nadar(); // "Lucas está nadando en el agua."

const boeing = new Avion("Boeing 747");
boeing.volar();     // "Boeing 747 está volando por los cielos."
boeing.aterrizar(); // "Boeing 747 ha aterrizado."


// 9. Crea un Singleton


class ConfiguracionApp {
    // 1. Propiedad estática para almacenar la única instancia
    static instancia = null;

    constructor(tema = "claro", idioma = "es") {
        // 2. Si ya existe una instancia previa, la devolvemos
        if (ConfiguracionApp.instancia) {
            return ConfiguracionApp.instancia;
        }

        // 3. Si no existe, inicializamos propiedades y guardamos 'this'
        this.tema = tema;
        this.idioma = idioma;
        ConfiguracionApp.instancia = this;
    }

    cambiarTema(nuevoTema) {
        this.tema = nuevoTema;
    }
}

// Uso:
const config1 = new ConfiguracionApp("oscuro", "es");
const config2 = new ConfiguracionApp("claro", "en"); // Ignora estos argumentos y devuelve config1

console.log(config1 === config2); // true (apuntan exactamente al mismo objeto en memoria)
console.log(config2.tema);        // "oscuro"

config1.cambiarTema("alto-contraste");
console.log(config2.tema);        // "alto-contraste"


// 10. Desarrolla un Proxy


// 1. Target (objetivo): el objeto original que queremos proteger
const cuentaUsuario = {
    nombre: "Carlos",
    saldo: 1000
};

// 2. Handler (manejador): define las "trampas" para interceptar lectura y escritura
const manejador = {
    // Trampa de lectura
    get(target, propiedad) {
        console.log(`[LOG] Leyendo propiedad "${propiedad}"`);
        if (propiedad in target) {
            return target[propiedad];
        }
        return `La propiedad "${propiedad}" no existe`;
    },

    // Trampa de escritura con validación
    set(target, propiedad, valor) {
        console.log(`[LOG] Intentando asignar ${valor} a "${propiedad}"`);

        if (propiedad === "saldo" && (typeof valor !== "number" || valor < 0)) {
            throw new Error("El saldo debe ser un número mayor o igual a 0.");
        }

        target[propiedad] = valor;
        return true; // Indica que la asignación se completó con éxito
    }
};

// 3. Creación del Proxy
const cuentaProtegida = new Proxy(cuentaUsuario, manejador);

// Uso:
console.log(cuentaProtegida.nombre); // [LOG] Leyendo propiedad "nombre" -> "Carlos"
console.log(cuentaProtegida.email);  // [LOG] Leyendo propiedad "email" -> "La propiedad "email" no existe"

cuentaProtegida.saldo = 1500;        // [LOG] Intentando asignar 1500 a "saldo"
console.log(cuentaUsuario.saldo);    // 1500 (el objeto original se actualizó)

cuentaProtegida.saldo = -200;     // ❌ Error: El saldo debe ser un número mayor o igual a 0.

