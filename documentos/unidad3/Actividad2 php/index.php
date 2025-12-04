<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Biblioteca - Registro de Libros</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .container {
            border: 1px solid #ccc;
            padding: 20px;
            margin-bottom: 20px;
        }
        h1, h2 {
            color: black;
        }
        label {
            display: block;
            margin-bottom: 5px;
        }
        input[type="text"], input[type="number"], input[type="url"] {
            width: 100%;
            padding: 5px;
            margin-bottom: 10px;
            border: 1px solid #ccc;
        }
        button {
            background-color: blue;
            color: white;
            padding: 10px 20px;
            border: none;
            cursor: pointer;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            border: 1px solid #ccc;
        }
        th, td {
            padding: 8px;
            text-align: left;
            border: 1px solid #ccc;
        }
        th {
            background-color: #f0f0f0;
        }
        .mensaje {
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #ccc;
        }
        .exito {
            background-color: #f0f8f0;
        }
        .error {
            background-color: #f8f0f0;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Biblioteca Digital</h1>
        <h2>Registro de Libros</h2>
        
        <form action="registrar.php" method="POST">
            <label for="titulo">Titulo:</label>
            <input type="text" id="titulo" name="titulo" required>
            
            <label for="autor">Autor:</label>
            <input type="text" id="autor" name="autor" required>
            
            <label for="precio">Precio:</label>
            <input type="number" id="precio" name="precio" step="0.01" min="0" required>
            
            <label for="editorial">Editorial:</label>
            <input type="text" id="editorial" name="editorial" required>
            
            <label for="enlace">Enlace:</label>
            <input type="url" id="enlace" name="enlace">
            
            <button type="submit">Registrar Libro</button>
        </form>
    </div>

    <div class="container">
        <h2>Libros Registrados</h2>
        
        <?php
        require_once 'conexion.php';
        
        if (isset($_GET['mensaje'])) {
            $tipo = $_GET['tipo'] ?? 'exito';
            echo "<div class='mensaje $tipo'>" . $_GET['mensaje'] . "</div>";
        }
        
        $sql = "SELECT * FROM libros ORDER BY fecha_registro DESC";
        $resultado = $conexion->query($sql);
        
        if ($resultado->num_rows > 0) {
            echo "<table>";
            echo "<tr>";
            echo "<th>ID</th>";
            echo "<th>Título</th>";
            echo "<th>Autor</th>";
            echo "<th>Precio</th>";
            echo "<th>Editorial</th>";
            echo "<th>Enlace</th>";
            echo "<th>Fecha de Registro</th>";
            echo "</tr>";
            
            while ($fila = $resultado->fetch_assoc()) {
                echo "<tr>";
                echo "<td>" . $fila['id'] . "</td>";
                echo "<td>" . $fila['titulo'] . "</td>";
                echo "<td>" . $fila['autor'] . "</td>";
                echo "<td>$" . number_format($fila['precio'], 2) . "</td>";
                echo "<td>" . $fila['editorial'] . "</td>";
                echo "<td>";
                if (!empty($fila['enlace'])) {
                    echo "<a href='" . $fila['enlace'] . "' target='_blank'>Ver enlace</a>";
                } else {
                    echo "Sin enlace";
                }
                echo "</td>";
                echo "<td>" . date('d/m/Y H:i', strtotime($fila['fecha_registro'])) . "</td>";
                echo "</tr>";
            }
            
            echo "</table>";
        } else {
            echo "<p>No hay libros registrados aun. Registra el primer libro.</p>";
        }
        
        $conexion->close();
        ?>
    </div>
</body>
</html>