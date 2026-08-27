const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const port = 3000;

// Oculta informações do Express por segurança
app.disable('x-powered-by');

// Ativa o CORS para permitir o acesso do Live Server (porta 5500)
app.use(cors());

// Serve arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Rota da API que retorna a data e hora
app.get('/api/hora', (req, res) => {
  const agora = new Date();
  res.json({
    data_utc: agora.toISOString(),
    data_local: agora.toLocaleString('pt-BR'),
    timestamp: agora.getTime()
  });
});

// Inicializa o servidor
app.listen(port, () => {
  console.log(`Servidor rodando com sucesso em http://localhost:${port}`);
});
