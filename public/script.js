
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const sendButton = document.getElementById("sendButton");
const newChatButton = document.getElementById("newChat");

let conversationHistory = [];

function agregarMensaje(texto, tipo) {
    const message = document.createElement("div");
    message.classList.add("message", tipo);

    const content = document.createElement("div");
    content.classList.add("message-content");
    content.textContent = texto;

    message.appendChild(content);
    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function mostrarEscribiendo() {
    const typing = document.createElement("div");
    typing.classList.add("typing");
    typing.id = "typing";
    typing.textContent = "Estefano está respondiendo...";

    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function quitarEscribiendo() {
    const typing = document.getElementById("typing");

    if (typing) {
        typing.remove();
    }
}

async function enviarMensaje(texto) {
    if (!texto.trim() || sendButton.disabled) return;

    const mensaje = texto.trim();

    const bienvenida = document.querySelector(".welcome");

    if (bienvenida) {
        bienvenida.remove();
    }

    agregarMensaje(mensaje, "user");

    conversationHistory.push({
        role: "user",
        content: mensaje
    });

    userInput.value = "";
    userInput.style.height = "auto";

    sendButton.disabled = true;
    mostrarEscribiendo();

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            cache: "no-store",
            body: JSON.stringify({
                messages: conversationHistory
            })
        });

        const data = await response.json();

        quitarEscribiendo();

        if (!response.ok) {
            throw new Error(data.error || "Error al comunicarse con el servidor.");
        }

        const respuesta = data.reply;

        agregarMensaje(respuesta, "bot");

        conversationHistory.push({
            role: "assistant",
            content: respuesta
        });

    } catch (error) {
        quitarEscribiendo();

        agregarMensaje(
            "No pude conectarme con el servidor. Comprueba que esté iniciado e inténtalo nuevamente.",
            "bot"
        );

        console.error("Error:", error);

    } finally {
        sendButton.disabled = false;
        userInput.focus();
    }
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();
    enviarMensaje(userInput.value);
});

userInput.addEventListener("input", function() {
    this.style.height = "auto";
    this.style.height = Math.min(this.scrollHeight, 130) + "px";
});

userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        chatForm.requestSubmit();
    }
});

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", function() {
        enviarMensaje(this.textContent);
    });
});

newChatButton.addEventListener("click", function() {
    conversationHistory = [];
    chatMessages.innerHTML = `
        <div class="welcome">
            <div class="welcome-avatar">E</div>
            <h2>Hola, soy Estefano.</h2>
            <p>
                Puedes preguntarme sobre mi formación,
                experiencia laboral, conocimientos y proyectos.
            </p>
            <div class="suggestions">
                <button class="suggestion">¿Dónde estudiaste?</button>
                <button class="suggestion">¿Qué experiencia tienes?</button>
                <button class="suggestion">¿Qué tecnologías manejas?</button>
                <button class="suggestion">¿Qué proyectos realizaste?</button>
            </div>
        </div>
    `;

    document.querySelectorAll(".suggestion").forEach(button => {
        button.addEventListener("click", function() {
            enviarMensaje(this.textContent);
        });
    });

    userInput.value = "";
    userInput.focus();
});
