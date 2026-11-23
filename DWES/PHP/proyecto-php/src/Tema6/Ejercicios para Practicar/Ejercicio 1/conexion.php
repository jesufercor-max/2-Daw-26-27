<?php
function conectarBD() {
    $host = "db";
    $dbname = "practicas-php";
    $usuario = "root";
    $password = "root";

    $conexion = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $usuario, $password);
    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    return $conexion;
}
?>



<!-- Ejercicio 1. Primera conexión a MySQL
Dificultad: 🟢

Crea una página llamada conexion.php.

Requisitos:
1. Crea una base de datos llamada practicas_php.
2. Crea una página PHP.
3. Utiliza PDO para conectarte a MySQL.
4. Configura la conexión para utilizar UTF-8.
5. Si la conexión funciona, muestra:
   Conexión establecida correctamente.
6. Si ocurre algún error, captura la excepción PDOException y muestra un mensaje.
7. Cierra la conexión correctamente. -->