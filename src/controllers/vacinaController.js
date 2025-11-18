const Vacina = require('../models/vacinaModel');

async function cadastrarVacina(req, res) {
  try {
    const { nome, observacao } = req.body;

    if (!nome || !nome.trim()) {
      return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
    }

    const nomeLimpo = nome.trim();

    // Verifica duplicado
    const existente = await Vacina.buscarVacinaPorNome(nomeLimpo);
    if (existente) {
      return res
        .status(409)
        .json({ erro: 'Já existe uma vacina cadastrada com esse nome.' });
    }

    const id = await Vacina.criarVacina(nomeLimpo, observacao || null);

    return res.status(201).json({
      mensagem: 'Vacina cadastrada com sucesso.',
      id,
      nome: nomeLimpo,
      observacao: observacao || null,
    });
  } catch (err) {
    console.error('Erro ao cadastrar vacina:', err);

    if (err.code === 'ER_DUP_ENTRY') {
      return res
        .status(409)
        .json({ erro: 'Já existe uma vacina cadastrada com esse nome.' });
    }

    return res.status(500).json({ erro: 'Erro interno ao cadastrar vacina.' });
  }
}

async function listarVacinas(req, res) {
  try {
    const vacinas = await Vacina.listarVacinas();
    return res.json(vacinas);
  } catch (err) {
    console.error('Erro ao listar vacinas:', err);
    return res.status(500).json({ erro: 'Erro interno ao listar vacinas.' });
  }
}

module.exports = {
  cadastrarVacina,
  listarVacinas,
};
