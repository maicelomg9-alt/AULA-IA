
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const express = require("express");
const path = require("path");
const OpenAI = require("openai");

const app = express();
const PORT = 3000;

const clienteIA = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});

app.get("/api/estado", (req, res) => {
  res.json({ mensaje: "Servidor de AULA IA funcionando" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const pregunta = req.body.pregunta;

    if (!pregunta || !pregunta.trim()) {
      return res.status(400).json({
        error: "Escribe una pregunta."
      });
    }

    const respuesta = await clienteIA.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Eres AULA IA, un asistente escolar amable que explica con claridad y ayuda a aprender.",
      input: pregunta
    });

    res.json({ respuesta: respuesta.output_text });
  } catch (error) {
    console.error("Error de la IA:", error.message);
    res.status(500).json({
      error: "No pude responder. Revisa la configuración del servidor."
    });
  }
});

app.listen(PORT, () => {
  console.log(`AULA IA lista en http://localhost:${PORT}`);
});
