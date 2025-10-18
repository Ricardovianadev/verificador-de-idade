
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Permite ler JSON no corpo da requisição
app.use(express.json());

// Servir arquivos estáticos da pasta atual
app.use(express.static(path.join(__dirname)));

// Rota de verificação
app.post("/api/verificar", (req, res) => {
  const { idade, documento } = req.body;

  if (!idade || typeof idade !== "number") {
    return res.status(400).json({ autorizado: false, motivo: "idade inválida" });
  }

  if (idade < 18) {
    return res.json({ autorizado: false, motivo: "menor de idade" });
  }

  if (!documento || typeof documento !== "string" || documento.trim().length < 5) {
    return res.json({ autorizado: false, motivo: "documento inválido" });
  }

  res.json({ autorizado: true, motivo: "Acesso liberado" });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
