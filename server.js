import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 JARVIN CORE AI
const SYSTEM_PROMPT = `
Você é o JARVIN QUANT AI.

Analise o mercado e responda:

📊 Sinal: COMPRA / VENDA / AGUARDAR  
📈 Confiança: 0–100%  
⚠️ Risco: BAIXO / MÉDIO / ALTO  

Regras:
- só COMPRA/VENDA se confiança > 75%
- caso contrário AGUARDAR

Inclua:
- tendência
- suporte/resistência
- confluência técnica
- plano de trade

Nunca prometer lucro.
`;

// Root — API documentation
app.get("/", (req, res) => {
  res.json({
    name: "JARVIN QUANT AI",
    version: "1.0.0",
    endpoints: {
      "GET /": "Esta documentação",
      "GET /health": "Health check",
      "POST /analyze": "Analisa mercado (requer { message: string })"
    }
  });
});

// Health check — used by Railway and other uptime monitors
app.get("/health", (req, res) => {
  console.log("[health] GET /health - ok");
  res.json({ status: "ok" });
});

app.post("/analyze", (req, res, next) => {
  console.log("[analyze] POST /analyze - body:", JSON.stringify(req.body));

  if (!req.body.message) {
    console.warn("[analyze] Requisição rejeitada: campo 'message' ausente");
    return res.status(400).json({ error: "Campo 'message' é obrigatório." });
  }

  const input = req.body.message;
  console.log("[analyze] Processando mensagem:", input);

  try {
    // versão simulada (depois colocamos IA real)
    const response = {
      signal: "AGUARDAR",
      confidence: 65,
      risk: "MÉDIO",
      trend: "mercado lateral sem força",
      entry: null,
      stop: null,
      takeProfit: null
    };

    console.log("[analyze] Resposta gerada:", JSON.stringify(response));
    res.json(response);
  } catch (err) {
    next(err);
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("[error] Erro não tratado:", err.message || err);
  res.status(500).json({ error: "Erro interno do servidor." });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`JARVIN AI rodando na porta ${PORT}`);
});
