<?php
$servidor = "localhost";
$usuario = "root";
$password = "";
$base_datos = "biblioteca";

$conexion = new mysqli($servidor, $usuario, $password);

if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

$sql_crear_bd = "CREATE DATABASE IF NOT EXISTS $base_datos";
if ($conexion->query($sql_crear_bd) === TRUE) {
    $conexion->select_db($base_datos);
    
    $sql_crear_tabla = "CREATE TABLE IF NOT EXISTS libros (
        id INT AUTO_INCREMENT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        autor VARCHAR(255) NOT NULL,
        precio DECIMAL(10,2) NOT NULL,
        editorial VARCHAR(255) NOT NULL,
        enlace VARCHAR(500),
        fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    
    if ($conexion->query($sql_crear_tabla) !== TRUE) {
        echo "Error al crear la tabla: " . $conexion->error;
    }
} else {
    echo "Error al crear la base de datos: " . $conexion->error;
}
?>