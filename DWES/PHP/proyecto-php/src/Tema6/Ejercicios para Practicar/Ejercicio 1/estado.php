<?php
require_once "conexion.php";

$mensaje = "";
$conectado = false;

try {
    // 2. Conectarse a la base de datos
    $conexion = conectarBD();

    // 3. Mensaje indicando que la conexión está activa
    $conectado = true;
    $mensaje = "La conexión con la base de datos está activa.";

    // 5. Cerrar la conexión
    $conexion = null;

} catch (PDOException $e) {
    // 4. Si no puede conectarse, mostrar el error correspondiente
    $conectado = false;
    $mensaje = "No se ha podido establecer conexión con la base de datos. Error: " . $e->getMessage();
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Estado de la Conexión</title>
</head>
<body>
    <h1>Estado del Servidor de Base de Datos</h1>

    <p style="color: <?= $conectado ? 'green' : 'red' ?>; font-weight: bold;">
        <?= htmlspecialchars($mensaje) ?>
    </p>

    <hr>
    <nav>
        <?php if ($conectado): ?>
            <a href="Ejercicio1.php">Ver listado de clientes</a>
        <?php else: ?>
            <a href="estado.php">Reintentar conexión</a>
        <?php endif; ?>
    </nav>
</body>
</html>
