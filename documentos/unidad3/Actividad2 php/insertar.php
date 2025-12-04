<?php
require_once 'conexion.php';

function insertarLibro($titulo, $autor, $precio, $editorial, $enlace = '') {
    global $conexion;
    
    if (empty($titulo) || empty($autor) || empty($editorial) || $precio <= 0) {
        return false;
    }
    
    $sql = "INSERT INTO libros (titulo, autor, precio, editorial, enlace) VALUES (?, ?, ?, ?, ?)";
    $stmt = $conexion->prepare($sql);
    
    if ($stmt) {
        $stmt->bind_param("ssdss", $titulo, $autor, $precio, $editorial, $enlace);
        $resultado = $stmt->execute();
        $stmt->close();
        return $resultado;
    }
    
    return false;
}
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['accion']) && $_POST['accion'] == 'insertar') {
    $titulo = $_POST['titulo'] ?? '';
    $autor = $_POST['autor'] ?? '';
    $precio = floatval($_POST['precio'] ?? 0);
    $editorial = $_POST['editorial'] ?? '';
    $enlace = $_POST['enlace'] ?? '';
    
    if (insertarLibro($titulo, $autor, $precio, $editorial, $enlace)) {
        echo json_encode(['success' => true, 'message' => 'Libro insertado correctamente']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al insertar el libro']);
    }
    exit();
}

$conexion->close();
?>