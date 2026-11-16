<?php
// Actualizar registro
$modificacion = "UPDATE cliente SET nombre='$_POST[nombre]', direccion='$_POST[direccion]', telefono='$_POST[telefono]' WHERE dni='$_POST[dni]'";
$conexion->exec($modificacion);
echo "Cliente modificado correctamente.<br>";
echo "<a href='index.php'>Volver al listado</a>";
?>