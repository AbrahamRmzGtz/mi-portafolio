<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if (isset($_POST['tarea']) && isset($_POST['tiempo_limite'])) {
        $tarea = $_POST['tarea'];
        $tiempo_limite = $_POST['tiempo_limite'];
        $fecha_creacion = time();
        
        $texto = $tarea . "|" . $fecha_creacion . "|" . $tiempo_limite . "\n";
        $archivo = fopen("pendientes.txt", "a");
        fwrite($archivo, $texto);
        fclose($archivo);
        
        echo "Tarea guardada con éxito.";
        
    } elseif (isset($_POST['completar'])) {
        $indice = $_POST['indice'];
        
        if (file_exists("pendientes.txt")) {
            $archivo = fopen("pendientes.txt", "r");
            $lineas = [];
            $contador = 0;
            $tareaCompletada = "";
            
            while (!feof($archivo)) {
                $linea = fgets($archivo);
                if (!empty(trim($linea))) {
                    if ($contador == $indice) {
                        $tareaCompletada = $linea;
                    } else {
                        $lineas[] = $linea;
                    }
                    $contador++;
                }
            }
            fclose($archivo);
            
            $archivo = fopen("pendientes.txt", "w");
            foreach ($lineas as $linea) {
                fwrite($archivo, $linea);
            }
            fclose($archivo);
            
            if (!empty($tareaCompletada)) {
                $archivo = fopen("completadas.txt", "a");
                fwrite($archivo, $tareaCompletada);
                fclose($archivo);
            }
            
            echo "Tarea completada.";
        }
    }
    
    $archivo = fopen("pendientes.txt", "r");
    if ($archivo) {
        while (!feof($archivo)) {
            $linea = fgets($archivo);
            if (!empty(trim($linea))) {
                $partes = explode("|", $linea);
                if (count($partes) >= 3) {
                    $fechaCreacion = $partes[1];
                    $tiempoLimite = $partes[2];
                    
                    if (time() > ($fechaCreacion + ($tiempoLimite * 60))) {
                        $archivoVencidas = fopen("no_completadas.txt", "a");
                        fwrite($archivoVencidas, $linea);
                        fclose($archivoVencidas);
                    }
                }
            }
        }
        fclose($archivo);
    }
    
    require 'index.php';
}
?>