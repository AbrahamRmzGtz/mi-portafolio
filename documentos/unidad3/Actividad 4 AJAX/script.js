
function mostrarSeccion(seccion) {
    var contenido = document.getElementById("contenido");
    
    if(seccion == 'inicio') {
        contenido.innerHTML = '<div id="seccion-inicio"><h2>Bienvenido a nuestra cafetería</h2><p>Disfruta del mejor café y los más deliciosos postres en un ambiente acogedor.</p></div>';
    } else {
        cargarContenidoAjax(seccion);
    }
}


function cargarContenidoAjax(seccion) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "servidor.php?seccion=" + seccion, true);
    xhr.onreadystatechange = function() {
        console.log(xhr.readyState);
        if(xhr.readyState == 4 && xhr.status == 200) {
            var json = JSON.parse(xhr.responseText);
            console.log(json);
            mostrarContenido(seccion, json);
        }
    }
    xhr.send();
}


function mostrarContenido(seccion, datos) {
    var contenido = document.getElementById("contenido");
    
    if(seccion == 'menu') {
        var html = '<div id="seccion-menu"><h2>Nuestro Menú</h2>';
        for(i = 0; i < datos.length; i++) {
            html += '<div class="categoria">';
            html += '<h3>' + datos[i].nombre + '</h3>';
            for(j = 0; j < datos[i].productos.length; j++) {
                html += '<div class="producto">';
                html += '<span class="nombre-producto">' + datos[i].productos[j].nombre + '</span>';
                html += '<span class="precio">$' + datos[i].productos[j].precio + '</span>';
                html += '<p>' + datos[i].productos[j].descripcion + '</p>';
                html += '</div>';
            }
            html += '</div>';
        }
        html += '</div>';
        contenido.innerHTML = html;
    }
    
    if(seccion == 'pedido') {
        var html = '<div id="seccion-pedido"><h2>Hacer Pedido</h2>';
        html += '<form id="form-pedido">';
        html += '<label>Nombre:</label><input type="text" id="nombre" required><br>';
        html += '<label>Teléfono:</label><input type="tel" id="telefono" required><br>';
        html += '<label>Producto:</label><select id="producto" required>';
        html += '<option value="">Seleccione...</option>';
        for(i = 0; i < datos.length; i++) {
            html += '<option value="' + datos[i].id + '">' + datos[i].nombre + ' - $' + datos[i].precio + '</option>';
        }
        html += '</select><br>';
        html += '<label>Cantidad:</label><input type="number" id="cantidad" min="1" value="1" required><br>';
        html += '<button type="button" onclick="enviarPedido()">Realizar Pedido</button>';
        html += '</form></div>';
        contenido.innerHTML = html;
    }
    
    if(seccion == 'contacto') {
        var html = '<div id="seccion-contacto"><h2>Contacto</h2>';
        html += '<p><strong>Dirección:</strong> ' + datos.direccion + '</p>';
        html += '<p><strong>Teléfono:</strong> ' + datos.telefono + '</p>';
        html += '<p><strong>Horarios:</strong> ' + datos.horarios + '</p>';
        html += '</div>';
        contenido.innerHTML = html;
    }
}


function enviarPedido() {
    var nombre = document.getElementById("nombre").value;
    var telefono = document.getElementById("telefono").value;
    var producto = document.getElementById("producto").value;
    var cantidad = document.getElementById("cantidad").value;
    
    if(nombre != "" && telefono != "" && producto != "" && cantidad != "") {
        var xhr = new XMLHttpRequest();
        xhr.open("POST", "servidor.php", true);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        
        xhr.onreadystatechange = function() {
            console.log(xhr.readyState);
            if(xhr.readyState == 4 && xhr.status == 200) {
                var response = JSON.parse(xhr.responseText);
                console.log(response);
                if(response.success) {
                    alert("Pedido realizado exitosamente. Número: " + response.numero_pedido);
                    document.getElementById("form-pedido").reset();
                } else {
                    alert("Error: " + response.message);
                }
            }
        }
        
        var params = "accion=pedido&nombre=" + encodeURIComponent(nombre) + 
                    "&telefono=" + encodeURIComponent(telefono) + 
                    "&producto=" + encodeURIComponent(producto) + 
                    "&cantidad=" + encodeURIComponent(cantidad);
        
        xhr.send(params);
    } else {
        alert("Por favor complete todos los campos");
    }
}


window.onload = function() {
    console.log('Página de cafetería cargada');
}