const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Personagem = require('./models/Personagem');

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

mongoose
  .connect('mongodb://127.0.0.1:27017/catalogo_personagens')
  .then(() => console.log('Conectado ao MongoDB com sucesso!'))
  .catch((erro) => console.error('Erro ao conectar no MongoDB:', erro));

app.get('/', (req, res) => {
  res.json({ mensagem: 'API do Catálogo de Personagens online!' });
});

app.post('/personagens', async (req, res) => {
  try {
    const novoPersonagem = await Personagem.create(req.body);
    res.status(201).json(novoPersonagem);
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao cadastrar personagem', detalhes: erro.message });
  }
});

app.get('/personagens', async (req, res) => {
  try {
    const lista = await Personagem.find().sort({ createdAt: -1 });
    res.json(lista);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao listar personagens' });
  }
});

app.get('/personagens/:id', async (req, res) => {
  try {
    const personagem = await Personagem.findById(req.params.id);
    if (!personagem) {
      return res.status(404).json({ erro: 'Personagem não encontrado' });
    }
    res.json(personagem);
  } catch (erro) {
    res.status(400).json({ erro: 'ID inválido' });
  }
});

app.put('/personagens/:id', async (req, res) => {
  try {
    const atualizado = await Personagem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!atualizado) {
      return res.status(404).json({ erro: 'Personagem não encontrado' });
    }
    res.json(atualizado);
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao atualizar personagem', detalhes: erro.message });
  }
});

app.delete('/personagens/:id', async (req, res) => {
  try {
    const removido = await Personagem.findByIdAndDelete(req.params.id);
    if (!removido) {
      return res.status(404).json({ erro: 'Personagem não encontrado' });
    }
    res.json({ mensagem: 'Personagem excluído com sucesso!' });
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao excluir personagem' });
  }
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});