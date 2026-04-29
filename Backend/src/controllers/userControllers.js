const findAll = require('../models/userModel').findAll;
const repo = require("../models/userModel");

const getAllUsers = async (req, res) => {
  try {
    const users = await findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

async function loginUser(req, res) {
  const { email, senha } = req.body;

  try {
    const users = await repo.findByEmail(email);

    if (users.length === 0) {
      return res.status(401).json({ erro: 'Usuário não encontrado' });
    }

    const user = users[0];

    if (senha !== user.senha) {
      return res.status(401).json({ erro: 'Senha incorreta' });
    }

    return res.status(200).json({
      mensagem: 'Login realizado com sucesso',
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email
      }
    });

  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: erro.message });
  }
}

module.exports = {
  getAllUsers,
  loginUser
};