<?php 
// Eliminar registro
$borrado = "DELETE FROM cliente WHERE dni='" . $_POST['dni'] . "'";
$conexion->exec($borrado);
echo "Cliente eliminado correctamente.<br>";
echo "<a href='index.php'>Volver al listado</a>";

?>