const mongoose = require('mongoose');

const PersonagemSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
    },
    obra: {
      type: String,
      required: true,
    },
    classeOuPoder: {
      type: String,
      required: true,
    },
    nivelPoder: {
      type: Number,
      required: true,
    },
    descricao: {
      type: String,
      default: '',
    },
    imagemUrl: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Personagem', PersonagemSchema);