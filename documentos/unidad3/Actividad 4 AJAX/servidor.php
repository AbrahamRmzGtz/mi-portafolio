<?php

$seccion = $_GET["seccion"] ?? null;


function obtenerMenu() {
    return [
        [
            'nombre' => 'Cafés',
            'productos' => [
                ['nombre' => 'Café Americano', 'descripcion' => 'Café negro tradicional', 'precio' => '35'],
                ['nombre' => 'Café Latte', 'descripcion' => 'Espresso con leche vaporizada', 'precio' => '45'],
                ['nombre' => 'Cappuccino', 'descripcion' => 'Espresso con leche y espuma', 'precio' => '42'],
                ['nombre' => 'Café Mocha', 'descripcion' => 'Espresso con chocolate y leche', 'precio' => '48']
            ]
        ],
        [
            'nombre' => 'Bebidas Frías',
            'productos' => [
                ['nombre' => 'Frappé de Café', 'descripcion' => 'Café helado con crema batida', 'precio' => '52'],
                ['nombre' => 'Smoothie de Frutas', 'descripcion' => 'Batido natural de frutas de temporada', 'precio' => '38'],
                ['nombre' => 'Limonada', 'descripcion' => 'Limonada natural con hierbabuena', 'precio' => '28'],
                ['nombre' => 'Té Helado', 'descripcion' => 'Té negro helado con limón', 'precio' => '32']
            ]
        ],
        [
            'nombre' => 'Postres',
            'productos' => [
                ['nombre' => 'Pastel de Chocolate', 'descripcion' => 'Delicioso pastel húmedo de chocolate', 'precio' => '55'],
                ['nombre' => 'Cheesecake', 'descripcion' => 'Tarta de queso con frutos rojos', 'precio' => '48'],
                ['nombre' => 'Tiramisu', 'descripcion' => 'Postre italiano con café y mascarpone', 'precio' => '52'],
                ['nombre' => 'Brownie', 'descripcion' => 'Brownie de chocolate con nueces', 'precio' => '38']
            ]
        ],
        [
            'nombre' => 'Desayunos',
            'productos' => [
                ['nombre' => 'Sandwich Club', 'descripcion' => 'Sandwich con pollo, tocino y vegetales', 'precio' => '65'],
                ['nombre' => 'Croissant Relleno', 'descripcion' => 'Croissant con jamón y queso', 'precio' => '42'],
                ['nombre' => 'Tostadas Francesas', 'descripcion' => 'Pan tostado con miel y frutas', 'precio' => '38'],
                ['nombre' => 'Bagel con Salmón', 'descripcion' => 'Bagel con salmón ahumado y queso crema', 'precio' => '72']
            ]
        ]
    ];
}

function obtenerProductosParaPedido() {
    return [
        ['id' => 1, 'nombre' => 'Café Americano', 'precio' => '35'],
        ['id' => 2, 'nombre' => 'Café Latte', 'precio' => '45'],
        ['id' => 3, 'nombre' => 'Cappuccino', 'precio' => '42'],
        ['id' => 4, 'nombre' => 'Café Mocha', 'precio' => '48'],
        ['id' => 5, 'nombre' => 'Frappé de Café', 'precio' => '52'],
        ['id' => 6, 'nombre' => 'Smoothie de Frutas', 'precio' => '38'],
        ['id' => 7, 'nombre' => 'Pastel de Chocolate', 'precio' => '55'],
        ['id' => 8, 'nombre' => 'Cheesecake', 'precio' => '48'],
        ['id' => 9, 'nombre' => 'Sandwich Club', 'precio' => '65'],
        ['id' => 10, 'nombre' => 'Croissant Relleno', 'precio' => '42']
    ];
}

function obtenerContacto() {
    return [
        'direccion' => 'Av. Principal 123, Centro, Ciudad',
        'telefono' => '(555) 123-4567',
        'horarios' => 'Lunes a Viernes: 7:00 AM - 9:00 PM<br>Sábados y Domingos: 8:00 AM - 10:00 PM'
    ];
}


if($seccion == 'menu') {
    $datos = obtenerMenu();
    echo json_encode($datos);
}

if($seccion == 'pedido') {
    $datos = obtenerProductosParaPedido();
    echo json_encode($datos);
}

if($seccion == 'contacto') {
    $datos = obtenerContacto();
    echo json_encode($datos);
}


if(isset($_POST['accion']) && $_POST['accion'] == 'pedido') {
    $nombre = $_POST['nombre'];
    $telefono = $_POST['telefono'];
    $producto = $_POST['producto'];
    $cantidad = $_POST['cantidad'];
    
 
    $numero_pedido = 'CAF' . date('Ymd') . rand(100, 999);
    

    $response = array(
        'success' => true,
        'numero_pedido' => $numero_pedido,
        'message' => 'Pedido procesado correctamente'
    );
    
    echo json_encode($response);
}
?>