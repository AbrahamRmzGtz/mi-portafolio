<?php
require_once 'conexion.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $titulo = trim($_POST['titulo']);
    $autor = trim($_POST['autor']);
    $precio = floatval($_POST['precio']);
    $editorial = trim($_POST['editorial']);
    $enlace = trim($_POST['enlace']);
    
    if (empty($titulo) || empty($autor) || empty($editorial) || $precio <= 0) {
        $mensaje = "Por favor, completa todos los campos obligatorios correctamente.";
        $tipo = "error";
        header("Location: index.php?mensaje=" . urlencode($mensaje) . "&tipo=" . $tipo);
        exit();
    }
    
    if (!empty($enlace) && !filter_var($enlace, FILTER_VALIDATE_URL)) {
        $mensaje = "El enlace proporcionado no es valido.";
        $tipo = "error";
        header("Location: index.php?mensaje=" . urlencode($mensaje) . "&tipo=" . $tipo);
        exit();
    }
    
    $sql = "INSERT INTO libros (titulo, autor, precio, editorial, enlace) VALUES (?, ?, ?, ?, ?)";
    $stmt = $conexion->prepare($sql);
    
    if ($stmt) {
        $stmt->bind_param("ssdss", $titulo, $autor, $precio, $editorial, $enlace);
        
        if ($stmt->execute()) {
            $mensaje = "Libro registrado: $titulo por $autor";
            $tipo = "exito";
        } else {
            $mensaje = "Error al registrar el libro: " . $stmt->error;
            $tipo = "error";
        }
        
        $stmt->close();
    } else {
        $mensaje = "Error al preparar la consulta: " . $conexion->error;
        $tipo = "error";
    }
    
    $conexion->close();
    
    header("Location: index.php?mensaje=" . urlencode($mensaje) . "&tipo=" . $tipo);
    exit();
} else {
    header("Location: index.php");
    exit();
}
?>