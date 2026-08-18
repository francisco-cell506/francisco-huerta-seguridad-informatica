// ================= ELEMENTOS =================

const login = document.getElementById("login");
const app = document.getElementById("app");

const usuario = document.getElementById("usuario");
const password = document.getElementById("password");
const entrar = document.getElementById("entrar");
const errorLogin = document.getElementById("errorLogin");

const nombreUsuario = document.getElementById("nombreUsuario");
const cerrarSesion = document.getElementById("cerrarSesion");

const boton = document.getElementById("enviar");
const input = document.getElementById("mensaje");
const mensajes = document.getElementById("mensajes");

const modoOscuro = document.getElementById("modoOscuro");

const subirImagen = document.getElementById("subirImagen");
const imagen = document.getElementById("imagen");

const buscar = document.getElementById("buscar");

const escribiendo = document.getElementById("escribiendo");


// ================= LOGIN =================

window.onload = () => {

    const user = localStorage.getItem("usuario");

    if (user) {
        mostrarApp(user);
    }

};


entrar.onclick = () => {

    if (
        usuario.value.trim() === "" ||
        password.value.trim() === ""
    ) {

        errorLogin.textContent = "Completa todos los campos";

        return;
    }

    localStorage.setItem(
        "usuario",
        usuario.value.trim()
    );

    mostrarApp(usuario.value.trim());

};


function mostrarApp(nombre) {

    login.style.display = "none";

    app.style.display = "flex";

    nombreUsuario.textContent = nombre;

    cargarConversacion();

}

// ================= ENTER EN LOGIN =================

password.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        entrar.click();

    }

});


cerrarSesion.onclick = () => {

    localStorage.removeItem("usuario");

    app.style.display = "none";

    login.style.display = "flex";

    usuario.value = "";

    password.value = "";

    errorLogin.textContent = "";

};


// ================= HORA =================

function horaActual() {

    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}


// ================= CONTACTOS =================

const fotos = {

    Juan: "https://i.pravatar.cc/60?img=1",

    Ana: "https://i.pravatar.cc/60?img=2",

    Carlos: "https://i.pravatar.cc/60?img=5",

    María: "https://i.pravatar.cc/60?img=9",

    Pedro: "https://i.pravatar.cc/60?img=12",

    Sofía: "https://i.pravatar.cc/60?img=16",

    Luis: "https://i.pravatar.cc/60?img=18"

};


// ================= CONVERSACIONES =================

let conversaciones = {

    Juan: "",
    Ana: "",
    Carlos: "",
    María: "",
    Pedro: "",
    Sofía: "",
    Luis: ""

};


const guardadas = localStorage.getItem("conversaciones");

if (guardadas) {

    try {

        conversaciones = JSON.parse(guardadas);

    } catch (error) {

        console.log(
            "Error al cargar conversaciones"
        );

    }

}


let chatActual = "Juan";


// ================= GUARDAR CONVERSACIÓN =================

function guardarConversacion() {

    conversaciones[chatActual] = mensajes.innerHTML;

    localStorage.setItem(
        "conversaciones",
        JSON.stringify(conversaciones)
    );

}

// ================= BORRAR MENSAJES =================

// ================= BORRAR MENSAJES =================

function agregarBotonBorrar(div) {

    if (div.querySelector(".botonEliminar")) {
        return;
    }

    const botonEliminar = document.createElement("button");

    botonEliminar.type = "button";

    botonEliminar.textContent = "🗑️";

    botonEliminar.className = "botonEliminar";

    botonEliminar.addEventListener("click", function(e) {

        e.stopPropagation();

        div.remove();

        guardarConversacion();

    });

    div.appendChild(botonEliminar);
}

// ================= ACTUALIZAR ÚLTIMO MENSAJE =================

function actualizarUltimoMensaje(texto) {

    const chats = document.querySelectorAll(".chat");

    let chatEncontrado = null;


    chats.forEach(chat => {

        if (chat.dataset.chat === chatActual) {

            chatEncontrado = chat;

        }

    });


    if (!chatEncontrado) return;


    const ultimoMensaje =
        chatEncontrado.querySelector(".info p");

    const hora =
        chatEncontrado.querySelector(".hora");


    if (ultimoMensaje) {

        ultimoMensaje.textContent = texto;

    }


    if (hora) {

        hora.textContent = horaActual();

    }


    // Mover el chat al principio

    const lista =
        document.querySelector(".listaChats");


    if (lista) {

        lista.insertBefore(
            chatEncontrado,
            lista.firstElementChild
        );

    }

}


// ================= CARGAR CONVERSACIÓN =================

function cargarConversacion() {

    if (conversaciones[chatActual]) {

        mensajes.innerHTML =
            conversaciones[chatActual];

    } else {

        mensajes.innerHTML = "";

    }


    mensajes.scrollTop =
        mensajes.scrollHeight;

}


// ================= ENVIAR MENSAJE =================

function enviarMensaje() {

    const textoUsuario =
        input.value.trim();


    if (textoUsuario === "") return;


    const div =
        document.createElement("div");


    div.className =
        "mensaje enviado";


    const texto =
        document.createElement("span");


    texto.textContent =
        textoUsuario;


    const hora =
        document.createElement("small");


    hora.textContent =
        horaActual() + " ✔️";


  div.appendChild(texto);

div.appendChild(hora);

agregarBotonBorrar(div);

mensajes.appendChild(div);

    guardarConversacion();


    actualizarUltimoMensaje(
        textoUsuario
    );


    input.value = "";


    mensajes.scrollTop =
        mensajes.scrollHeight;


    setTimeout(() => {

        hora.textContent =
            horaActual() + " ✔️✔️";

        guardarConversacion();

    }, 1000);


    respuestaAutomatica(
        textoUsuario
    );

}


boton.onclick =
    enviarMensaje;


// ================= ENTER =================

input.addEventListener(
    "keydown",
    (e) => {

        if (e.key === "Enter") {

            enviarMensaje();

        }

    }
);


// ================= RESPUESTA AUTOMÁTICA =================

function respuestaAutomatica(texto) {

    setTimeout(() => {

        const textoMinuscula =
            texto.toLowerCase();


        let respuesta =
            "Entiendo 👍";


        if (
            textoMinuscula.includes("hola") ||
            textoMinuscula.includes("buenas")
        ) {

            respuesta =
                "Hola 👋 ¿Cómo estás?";

        }

        else if (
            textoMinuscula.includes("bien")
        ) {

            respuesta =
                "Qué bueno 😊 ¿Qué haces?";

        }

        else if (
            textoMinuscula.includes("mal")
        ) {

            respuesta =
                "Espero que mejores. Podemos platicar.";

        }

        else if (
            textoMinuscula.includes("que haces") ||
            textoMinuscula.includes("qué haces")
        ) {

            respuesta =
                "Aquí tranquilo 😄 ¿Y tú qué haces?";

        }

        else if (
            textoMinuscula.includes("tarea") ||
            textoMinuscula.includes("escuela")
        ) {

            respuesta =
                "También tengo cosas de la escuela 😅";

        }

        else if (
            textoMinuscula.includes("gracias")
        ) {

            respuesta =
                "De nada 👍";

        }

        else if (
            textoMinuscula.includes("adios") ||
            textoMinuscula.includes("adiós")
        ) {

            respuesta =
                "Nos vemos después 👋";

        }

        else if (
            textoMinuscula.includes("?")
        ) {

            respuesta =
                "Buena pregunta 🤔";

        }


        const div =
            document.createElement("div");


        div.className =
            "mensaje recibido";


        const textoRespuesta =
            document.createElement("span");


        textoRespuesta.textContent =
            respuesta;


        const hora =
            document.createElement("small");


        hora.textContent =
            horaActual();


      div.appendChild(textoRespuesta);

div.appendChild(hora);

agregarBotonBorrar(div);

mensajes.appendChild(div);

        guardarConversacion();


        actualizarUltimoMensaje(
            respuesta
        );


        mensajes.scrollTop =
            mensajes.scrollHeight;


    }, 1800);

}


// ================= ESCRIBIENDO =================

input.addEventListener(
    "input",
    () => {

        escribiendo.textContent =
            "Escribiendo...";


        clearTimeout(
            window.tiempo
        );


        window.tiempo =
            setTimeout(() => {

                escribiendo.textContent =
                    "";

            }, 1000);

    }
);


// ================= MODO OSCURO =================

modoOscuro.onclick = () => {

    document.body.classList.toggle(
        "dark"
    );

};


// ================= IMAGEN =================

subirImagen.onclick = () => {

    imagen.click();

};


imagen.onchange = (e) => {

    const archivo =
        e.target.files[0];


    if (!archivo) return;


    const lector =
        new FileReader();


    lector.onload = () => {

        const div =
            document.createElement("div");


        div.className =
            "mensaje enviado";


        const foto =
            document.createElement("img");


        foto.className =
            "imagenChat";


        foto.src =
            lector.result;


        const hora =
            document.createElement("small");


        hora.textContent =
            horaActual() + " ✔️✔️";


        div.appendChild(foto);

div.appendChild(hora);

agregarBotonBorrar(div);

mensajes.appendChild(div);


        guardarConversacion();


        actualizarUltimoMensaje(
            "📷 Imagen"
        );


        mensajes.scrollTop =
            mensajes.scrollHeight;

    };


    lector.readAsDataURL(
        archivo
    );

};


// ================= BUSCADOR =================

buscar.addEventListener(
    "keyup",
    () => {

        const texto =
            buscar.value.toLowerCase();


        document
            .querySelectorAll(".chat")
            .forEach(chat => {

                const contenido =
                    chat.innerText.toLowerCase();


                if (
                    contenido.includes(texto)
                ) {

                    chat.style.display =
                        "flex";

                } else {

                    chat.style.display =
                        "none";

                }

            });

    }
);


// ================= CAMBIO DE CHAT =================

document
    .querySelectorAll(".chat")
    .forEach(chat => {

        chat.addEventListener(
            "click",
            () => {

                guardarConversacion();


                chatActual =
                    chat.dataset.chat;


                document
                    .getElementById("nombreChat")
                    .textContent =
                    chatActual;


                document
                    .getElementById("fotoChat")
                    .src =
                    fotos[chatActual];


                cargarConversacion();


                document
                    .querySelectorAll(".chat")
                    .forEach(c => {

                        c.classList.remove(
                            "activo"
                        );

                    });


                chat.classList.add(
                    "activo"
                );

            }
        );

    });