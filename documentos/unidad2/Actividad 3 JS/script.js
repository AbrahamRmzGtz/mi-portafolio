document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('imcForm');
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    const resultadoDiv = document.getElementById('resultado');
    const imagenIMC = document.getElementById('imagenIMC');
    const imagenResultado = document.getElementById('imagenResultado');
    const imagenPeso = document.getElementById('imagenPeso');

    const categoriasIMC = {
        infrapeso: {
            min: 0,
            max: 18.5,
            mensaje: 'Infrapeso',
            descripcion: 'Tu IMC indica que tienes bajo peso. Considera consultar con un profesional de la salud.',
            imagen: 'img/img/infrapeso.png',
            clase: 'infrapeso'
        },
        normal: {
            min: 18.5,
            max: 25,
            mensaje: 'Peso Normal',
            descripcion: '¡Excelente! Tu IMC está en el rango saludable. Mantén tus hábitos saludables.',
            imagen: 'img/img/normal.png',
            clase: 'normal'
        },
        sobrepeso: {
            min: 25,
            max: 30,
            mensaje: 'Sobrepeso',
            descripcion: 'Tu IMC indica sobrepeso. Considera adoptar hábitos más saludables.',
            imagen: 'img/img/sobrepeso.png',
            clase: 'sobrepeso'
        },
        obesidad: {
            min: 30,
            max: 40,
            mensaje: 'Obesidad',
            descripcion: 'Tu IMC indica obesidad. Es recomendable consultar con un profesional de la salud.',
            imagen: 'img/img/obesidad.png',
            clase: 'obesidad'
        },
        obesidadMorbida: {
            min: 40,
            max: 100,
            mensaje: 'Obesidad Mórbida',
            descripcion: 'Tu IMC indica obesidad mórbida. Es importante consultar con un médico urgentemente.',
            imagen: 'img/img/obesidadM.png',
            clase: 'obesidadMorbida'
        }
    };


    function calcularIMC(peso, altura) {
        return peso / (altura * altura);
    }

 
    function determinarCategoria(imc) {
        for (const [categoria, datos] of Object.entries(categoriasIMC)) {
            if (imc >= datos.min && imc < datos.max) {
                return datos;
            }
        }
        return categoriasIMC.obesidadMorbida; 
    }


    function mostrarImagenResultado(rutaImagen) {
        imagenPeso.src = rutaImagen;
        imagenResultado.style.display = 'block';
    }

 
    function mostrarAlertaObesidadMorbida() {
        alert('ATENCIÓN: Tu IMC es superior a 40, lo que indica obesidad mórbida. Es muy importante que consultes con un médico lo antes posible para recibir orientación profesional sobre tu salud.');
    }


    function mostrarResultado(imc, categoria) {
        const imcRedondeado = imc.toFixed(2);
        
        resultadoDiv.innerHTML = `
            <h3>Tu IMC es: ${imcRedondeado}</h3>
            <p><strong>Categoría:</strong> ${categoria.mensaje}</p>
            <p>${categoria.descripcion}</p>
        `;
        

        resultadoDiv.classList.add('mostrar');
        

        mostrarImagenResultado(categoria.imagen);
        

        if (imc > 40) {
            mostrarAlertaObesidadMorbida();
        }
    }


    function validarInputs(peso, altura) {
        const errores = [];
        
        if (peso <= 0 || peso > 500) {
            errores.push('El peso debe estar entre 1 y 500 kg');
        }
        
        if (altura <= 0 || altura > 3) {
            errores.push('La altura debe estar entre 0.1 y 3 metros');
        }
        
        return errores;
    }

  
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const peso = parseFloat(pesoInput.value);
        const altura = parseFloat(alturaInput.value);
        
    
        const errores = validarInputs(peso, altura);
        
        if (errores.length > 0) {
            alert('Errores encontrados:\n' + errores.join('\n'));
            return;
        }

        const imc = calcularIMC(peso, altura);
        
        
        const categoria = determinarCategoria(imc);
        
    
        mostrarResultado(imc, categoria);
    });

 
});
