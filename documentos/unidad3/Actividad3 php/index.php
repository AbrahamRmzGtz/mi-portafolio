<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>To-Do List</title>
</head>
<body>
    <h1>To-Do List</h1>
    
    <form method="post" action="guardar.php">
        Tarea: <input type="text" name="tarea" required><br>
        Tiempo limite (minutos): <input type="number" name="tiempo_limite" required><br>
        <input type="submit" value="Agregar Tarea">
    </form>
    
    <h2>Tareas Pendientes</h2>
    <?php
        if (file_exists("pendientes.txt")) {
            $archivo = fopen("pendientes.txt", "r");
            $contador = 0;
            while (!feof($archivo)) {
                $linea = fgets($archivo);
                if (!empty(trim($linea))) {
                    $partes = explode("|", $linea);
                    if (count($partes) >= 3) {
                        $tarea = $partes[0];
                        $fechaCreacion = $partes[1];
                        $tiempoLimite = $partes[2];
                        $tiempoRestante = ($fechaCreacion + ($tiempoLimite * 60)) - time();
                        
                        if ($tiempoRestante > 0) {
                            echo "<div>";
                            echo "<strong>$tarea</strong> - Tiempo restante: " . round($tiempoRestante / 60) . " minutos<br>";
                            echo "<form method='post' action='guardar.php' style='display:inline;'>";
                            echo "<input type='hidden' name='indice' value='$contador'>";
                            echo "<input type='submit' name='completar' value='Completar'>";
                            echo "</form><br>";
                            echo "</div>";
                        }
                    }
                    $contador++;
                }
            }
            fclose($archivo);
        } else {
            echo "No hay tareas pendientes.<br>";
        }
    ?>
    
    <h2>Tareas Completadas</h2>
    <?php
        if (file_exists("completadas.txt")) {
            $archivo = fopen("completadas.txt", "r");
            while (!feof($archivo)) {
                $linea = fgets($archivo);
                if (!empty(trim($linea))) {
                    $partes = explode("|", $linea);
                    echo "<div><strong>" . $partes[0] . "</strong> - Completada</div>";
                }
            }
            fclose($archivo);
        } else {
            echo "No hay tareas completadas.<br>";
        }
    ?>
    
    <h2>Tareas No Completadas</h2>
    <?php
        if (file_exists("no_completadas.txt")) {
            $archivo = fopen("no_completadas.txt", "r");
            while (!feof($archivo)) {
                $linea = fgets($archivo);
                if (!empty(trim($linea))) {
                    $partes = explode("|", $linea);
                    echo "<div><strong>" . $partes[0] . "</strong> - Tiempo vencido</div>";
                }
            }
            fclose($archivo);
        } else {
            echo "No hay tareas no completadas.<br>";
        }
    ?>
</body>
</html>