
import { buscarRespuestaDirecta } from "../conocimiento.js";

export default function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Método no permitido."
        });
    }

    try {
        const { messages } = req.body ?? {};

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

        console.log("Pregunta recibida:", ultimoMensaje.content);

        const respuesta = buscarRespuestaDirecta(
            ultimoMensaje.content
        );

        if (respuesta) {
            return res.status(200).json({
                reply: respuesta,
                source: "conocimiento"
            });
        }

        return res.status(200).json({
            reply: "No tengo ese dato confirmado en mi información profesional. Puedes preguntarme sobre mis estudios, experiencia, conocimientos o proyectos.",
            source: "fallback"
        });

    } catch (error) {
        console.error("Error:", error);

        return res.status(500).json({
            error: "Ocurrió un error al procesar tu mensaje."
        });
    }
}
