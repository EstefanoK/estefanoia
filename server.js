
import express from "express";
import { buscarRespuestaDirecta } from "./conocimiento.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", (req, res) => {
    try {
        const { messages } = req.body;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                error: "Debes enviar un mensaje."
            });
        }

        const ultimoMensaje = messages[messages.length - 1];

        if (
            ultimoMensaje.role !== "user" ||
            typeof ultimoMensaje.content !== "string" ||
            !ultimoMensaje.content.trim()
        ) {
            return res.status(400).json({
                error: "Mensaje inválido."
            });
        }

        const pregunta = ultimoMensaje.content;

        console.log("--------------------------------");
        console.log("PREGUNTA RECIBIDA:", pregunta);

        const respuesta = buscarRespuestaDirecta(pregunta);

        console.log("RESPUESTA ENCONTRADA:", respuesta);

        if (respuesta) {
            return res.json({
                reply: respuesta,
                source: "conocimiento"
            });
        }

        return res.json({
            reply: "No tengo ese dato confirmado en mi información profesional. Puedes preguntarme sobre mis estudios, experiencia, tecnologías o proyectos.",
            source: "fallback"
        });

    } catch (error) {
        console.error("ERROR:", error);

        return res.status(500).json({
            error: "Ocurrió un error al procesar tu mensaje."
        });
    }
});

app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log(`Estefano AI iniciado en http://localhost:${PORT}`);
    console.log("Sistema de respuestas por palabras clave activo.");
    console.log("Sin Ollama y sin API de inteligencia artificial.");
    console.log("--------------------------------");
});
