<?php
require_once "conexion.php";

try {
    $conexion = conectarBD();
    $consulta = $conexion->query("SELECT dni, nombre, direccion, telefono FROM cliente");
    $clientes = $consulta->fetchAll(PDO::FETCH_OBJ);
    
    // Cerramos la conexión tras obtener los datos
    $conexion = null;
} catch (PDOException $e) {
    // Si falla, redirigimos automáticamente a estado.php para ver el diagnóstico
    header("Location: estado.php");
    exit;
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ejercicio 1</title>
</head>
<body>
    <nav>
        <a href="estado.php">Comprobar estado de la conexión</a>
    </nav>
    <hr>

    <h1>Listado de Clientes</h1>

    <table border="1" cellpadding="8" cellspacing="0">
        <thead>
            <tr>
                <th>DNI</th>
                <th>Nombre</th>
                <th>Dirección</th>
                <th>Teléfono</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($clientes as $cliente): ?>
                <tr>
                    <td><?= htmlspecialchars($cliente->dni) ?></td>
                    <td><?= htmlspecialchars($cliente->nombre) ?></td>
                    <td><?= htmlspecialchars($cliente->direccion) ?></td>
                    <td><?= htmlspecialchars($cliente->telefono) ?></td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</body>
</html>