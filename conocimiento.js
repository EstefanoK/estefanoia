
function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[¿?¡!.,;:]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

export const preguntas = [

    // SALUDOS
    {
        palabras: [
            "hola",
            "buenos dias",
            "buenas tardes",
            "buenas noches",
            "hey",
            "que tal",
            "como estas"
        ],
        respuesta: "¡Hola! Soy Estefano AI. Puedo contarte sobre mis estudios, experiencia laboral, conocimientos técnicos, proyectos e intereses personales. ¿Qué te gustaría saber?"
    },

    // ESTUDIOS
    {
        palabras: [
            "donde estudiaste",
            "donde estudias",
            "en que instituto estudiaste",
            "en que universidad estudiaste",
            "que carrera estudiaste",
            "que estudiaste",
            "formacion academica",
            "donde realizaste tus estudios",
            "en que instituto estudias",
            "donde te formaste",
            "que estudios tienes"
        ],
        respuesta: "Estudié Desarrollo de Software en SENATI y terminé mi formación técnica en 2025. Actualmente, mi título técnico está en proceso."
    },

    // TITULACION
    {
        palabras: [
            "tienes titulo",
            "eres titulado",
            "titulo tecnico",
            "ya te titulaste",
            "tienes titulo profesional",
            "estas titulado",
            "eres egresado"
        ],
        respuesta: "Soy egresado de Desarrollo de Software en SENATI. Actualmente, mi título técnico está en proceso."
    },

    // CONOCIMIENTOS
    {
        palabras: [
            "tus conocimientos",
            "cuales son tus conocimientos",
            "que conocimientos tienes",
            "que sabes hacer",
            "tus habilidades",
            "tus habilidades tecnicas",
            "que tecnologias manejas",
            "que tecnologias conoces",
            "que lenguajes manejas",
            "que herramientas utilizas",
            "que dominas",
            "cuales son tus habilidades",
            "conocimientos tecnicos",
            "que programas sabes utilizar"
        ],
        respuesta: "Manejo HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, PHP, Laravel y MySQL. También utilizo Git y GitHub. Además, tengo conocimientos de Shopify y herramientas de inteligencia artificial como ChatGPT y Claude."
    },

    // EXPERIENCIA LABORAL
    {
        palabras: [
            "cuentame tu experiencia",
            "que experiencia tienes",
            "experiencia laboral",
            "donde has trabajado",
            "donde trabajaste",
            "donde treabajaste",
            "en que empresa trabajaste",
            "empresas donde trabajaste",
            "lugares donde trabajaste",
            "tu experiencia profesional"
        ],
        respuesta: "Tengo experiencia como desarrollador web Fullstack Jr en NEONHOUSELED SAC, trabajando en el proyecto Centro Psicológico Contigo Voy, y en ASDEN ONG. He desarrollado interfaces, funcionalidades web, mejoras SEO y herramientas de gestión de contenidos."
    },

    // PROYECTOS
    {
        palabras: [
            "que proyectos realizaste",
            "que proyectos has realizado",
            "cuales son tus proyectos",
            "que proyectos tienes",
            "tus proyectos",
            "hablame de tus proyectos",
            "que trabajos desarrollaste",
            "que aplicaciones desarrollaste",
            "que proyectos desarrollaste",
            "muestrame tus proyectos",
            "proyectos que hiciste",
            "cuentame tus proyectos"
        ],
        respuesta: "He trabajado en diferentes proyectos de desarrollo web:\n\n1. Centro Psicológico Contigo Voy: participé en el desarrollo de interfaces y funcionalidades web utilizando Next.js, TypeScript y Tailwind CSS.\n\n2. ASDEN ONG: trabajé en funcionalidades web, gestión de contenidos y optimización SEO utilizando Laravel.\n\n3. CriptoLand: desarrollé una aplicación con React que muestra información y precios de criptomonedas mediante la API REST de CoinCap. El proyecto fue desplegado en Vercel.\n\n4. Shopify: realicé un proyecto de tienda virtual de práctica, personalizando temas con Liquid, HTML y CSS, además de configurar productos, colecciones, pagos y envíos."
    },

    // ASDEN
    {
        palabras: [
            "que hiciste en asden",
            "experiencia en asden",
            "funciones en asden",
            "trabajo en asden",
            "que es asden",
            "hablame de asden"
        ],
        respuesta: "En ASDEN ONG trabajé como desarrollador web Fullstack Jr. Desarrollé funcionalidades para editar URLs dinámicamente, implementé mejoras SEO técnicas y administré contenidos como productos, blogs y páginas informativas."
    },

    // CONTIGO VOY
    {
        palabras: [
            "que hiciste en neonhouseled",
            "que hiciste en contigo voy",
            "experiencia en neonhouseled",
            "experiencia en contigo voy",
            "funciones en contigo voy",
            "que es contigo voy",
            "hablame de contigo voy"
        ],
        respuesta: "En NEONHOUSELED SAC trabajé en el proyecto Centro Psicológico Contigo Voy. Desarrollé interfaces con Next.js, TypeScript y Tailwind CSS, implementé formularios de autenticación, funcionalidades dinámicas y modo oscuro."
    },

    // CRIPTOLAND
    {
        palabras: [
            "que es criptoland",
            "hablame de criptoland",
            "proyecto criptoland",
            "que desarrollaste en criptoland",
            "que hiciste en criptoland"
        ],
        respuesta: "Desarrollé CriptoLand, una aplicación web con React que muestra información de criptomonedas en tiempo real mediante la API REST de CoinCap. Implementé actualización dinámica de precios y desplegué el proyecto en Vercel."
    },

    // SHOPIFY
    {
        palabras: [
            "sabes shopify",
            "conoces shopify",
            "experiencia en shopify",
            "has trabajado con shopify",
            "que hiciste en shopify",
            "sabes crear tiendas virtuales",
            "sabes crear tiendas online"
        ],
        respuesta: "Tengo conocimientos autodidactas de Shopify. He configurado una tienda virtual, personalizado temas con Liquid, HTML y CSS, creado secciones con Custom Liquid y configurado productos, colecciones, pagos y envíos."
    },

    // PRESENTACION
    {
        palabras: [
            "hablame de ti",
            "presentate",
            "quien eres",
            "cuentame sobre ti",
            "presentacion personal",
            "como te describes",
            "quien es estefano"
        ],
        respuesta: "Soy egresado de Desarrollo de Software en SENATI y desarrollador web Fullstack Jr. Tengo experiencia trabajando en proyectos web con tecnologías frontend y backend. Me considero una persona autodidacta, con interés por aprender y seguir desarrollándome profesionalmente en el área tecnológica."
    },

    // INTELIGENCIA ARTIFICIAL
    {
        palabras: [
            "que herramientas de inteligencia artificial utilizas",
            "que ia utilizas",
            "utilizas inteligencia artificial",
            "usas chatgpt",
            "usas claude",
            "que herramientas de ia conoces"
        ],
        respuesta: "Utilizo herramientas de inteligencia artificial como ChatGPT y Claude como apoyo para investigar, resolver dudas, aprender nuevas tecnologías y mejorar mi trabajo de desarrollo."
    },

    // AUTODIDACTA
    {
        palabras: [
            "eres autodidacta",
            "te consideras autodidacta",
            "aprendes por tu cuenta",
            "aprendes solo",
            "como aprendes nuevas tecnologias",
            "como aprendes",
            "sabes aprender por tu cuenta",
            "aprendes de manera independiente"
        ],
        respuesta: "Sí, me considero una persona autodidacta. Me gusta investigar, buscar información y aprender por mi cuenta. Cuando encuentro una tecnología o herramienta que no conozco, intento comprenderla y ponerla en práctica mediante ejercicios y proyectos."
    },

    // FORTALEZAS
    {
        palabras: [
            "cuales son tus fortalezas",
            "tus fortalezas",
            "cual es tu mayor fortaleza",
            "en que destacas",
            "cuales son tus cualidades",
            "que cualidades tienes"
        ],
        respuesta: "Considero que mis principales fortalezas son mi capacidad para aprender de manera autodidacta, mi interés por investigar y resolver problemas, y mi disposición para adaptarme a nuevas herramientas y tecnologías."
    },

    // DEBILIDADES
    {
        palabras: [
            "cuales son tus debilidades",
            "tus debilidades",
            "cual es tu mayor debilidad",
            "que aspectos debes mejorar",
            "que necesitas mejorar"
        ],
        respuesta: "Considero que siempre hay aspectos que mejorar. Actualmente busco seguir fortaleciendo mis conocimientos técnicos, ganar más experiencia profesional y mejorar continuamente mis habilidades."
    },

    // OBJETIVOS
    {
        palabras: [
            "cuales son tus objetivos",
            "tus objetivos profesionales",
            "que objetivos tienes",
            "donde te ves en el futuro",
            "que esperas lograr",
            "cuales son tus metas",
            "tus metas profesionales"
        ],
        respuesta: "Mi objetivo es seguir creciendo profesionalmente en el área tecnológica, adquirir nuevos conocimientos, participar en proyectos reales y fortalecer mis habilidades para asumir mayores responsabilidades."
    },

    // MOTIVACION
    {
        palabras: [
            "que te motiva",
            "que te apasiona",
            "que te gusta de la tecnologia",
            "por que elegiste desarrollo de software",
            "por que estudiaste desarrollo de software"
        ],
        respuesta: "Me interesa la tecnología y la posibilidad de crear soluciones digitales. Me gusta aprender herramientas nuevas, investigar cómo funcionan y aplicarlas en proyectos."
    },

    // INTERESES Y GUSTOS PERSONALES
    {
        palabras: [
            "que te gusta",
            "que te gusta hacer",
            "que cosas te gustan",
            "que es lo que te gusta",
            "cuales son tus gustos",
            "tus gustos",
            "que disfrutas",
            "que actividades prefieres",
            "tus intereses personales",
            "que haces en tu tiempo libre",
            "cuales son tus hobbies",
            "tus pasatiempos",
            "cuentame tus gustos",
            "que haces para divertirte"
        ],
        respuesta: "Me gusta jugar al fútbol en mi tiempo libre. También me interesa la tecnología, aprender cosas nuevas, investigar herramientas y descubrir cómo funcionan."
    },

    // FUTBOL Y DEPORTES
    {
        palabras: [
            "te gusta el futbol",
            "juegas futbol",
            "practicas algun deporte",
            "cual es tu deporte favorito",
            "te gusta algun deporte",
            "que deporte practicas",
            "juegas algun deporte"
        ],
        respuesta: "Sí, me gusta jugar al fútbol. Es una de las actividades que disfruto realizar en mi tiempo libre."
    },

    // TRABAJO EN EQUIPO
    {
        palabras: [
            "sabes trabajar en equipo",
            "trabajas en equipo",
            "te gusta trabajar en equipo",
            "como trabajas en equipo"
        ],
        respuesta: "Sí, tengo experiencia participando en proyectos de desarrollo web. Considero importante la comunicación, la colaboración y la organización para alcanzar los objetivos de un equipo."
    },

    // APRENDIZAJE
    {
        palabras: [
            "estas dispuesto a aprender",
            "puedes aprender nuevas tecnologias",
            "te adaptas a nuevas tecnologias",
            "estarias dispuesto a capacitarte",
            "tienes disponibilidad para aprender"
        ],
        respuesta: "Sí, tengo disposición para aprender nuevas tecnologías y herramientas. Me considero autodidacta y estoy abierto a seguir capacitándome para mejorar profesionalmente."
    }

];

// BUSCADOR DE RESPUESTAS
export function buscarRespuestaDirecta(pregunta) {
    const texto = normalizar(pregunta);

    for (const item of preguntas) {
        for (const palabra of item.palabras) {
            const clave = normalizar(palabra);

            if (
                texto === clave ||
                texto.includes(clave)
            ) {
                return item.respuesta;
            }
        }
    }

    return null;
}
