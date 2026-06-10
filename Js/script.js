// Paso 1:Capturar el Formulario
const formulario = document.getElementById("Formulario");

// Paso 2: Detectar el evento Submit
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Paso 3: Capturar los campos escritos en nuestro formulario.
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const asunto = document.getElementById("asunto").value;
    const mensaje = document.getElementById("mensaje").value;

// Validaciones utilizando condicionales.
     if(nombre.length < 3){
        alert("El nombre debe tener al menos 3 caracteres");
        return;
    }

    if(!correo.includes("@") || !correo.includes(".")){
        alert("El correo no es válido");
        return;
    }

    if(asunto === ""){
        alert("El asunto no puede estar vacío");
        return;
    }

    if(mensaje.length < 40){
        alert("El mensaje debe tener al menos 40 caracteres");
        return;
    }

    // Si todo está correcto
    alert("Formulario enviado correctamente ✅");

    formulario.reset();
});