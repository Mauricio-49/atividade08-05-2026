const express = require('express');

const connectDatabase = require('./config/database');
const limiter = require("./config/rateLimiter");
const Pessoa = require('./models/pessoa');

const app = express();
const PORT = 3000;
app.use(limiter);

app.use(express.json());

// Rota principal
app.get('/', (req, res) => {
  res.json({ mensagem: 'API REST em Node.js com Express.' });
});

// Buscar todas as pessoas
app.get('/pessoas', async (req, res) => {
  try {
    const pessoas = await Pessoa.find();
    res.status(200).json(pessoas);
  } catch (error) {
    res.status(500).json({
      mensagem: 'Erro ao buscar pessoas.',
      erro: error.message,
    });
  }
});

// Criar nova pessoa (adicionei porque sua API precisa disso)
app.post('/pessoas', async (req, res) => {
  try {
    const novaPessoa = new Pessoa(req.body);
    const pessoaSalva = await novaPessoa.save();

    res.status(201).json(pessoaSalva);
  } catch (error) {
    res.status(400).json({
      mensagem: 'Erro ao cadastrar pessoa.',
      erro: error.message,
    });
  }
});

// Inicializar servidor
async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Nao foi possivel iniciar a aplicacao.', error.message);
  }
}

startServer();