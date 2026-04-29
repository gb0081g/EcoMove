const db = require("../config/db");


async function findByEmail(email) {
  const [rows] = await db.query(
    'SELECT * FROM eco_users WHERE email = ?',
    [email]
  );
  return rows;
}

async function createUser(nome, email, senha) {
  const [result] = await db.query(
    'INSERT INTO eco_users (nome, email, senha) VALUES (?, ?, ?)',
    [nome, email, senha]
  );
  return result;
}

async function findAll() {
  const [rows] = await db.query("SELECT id, nome, email FROM eco_users");
  return rows;
}

module.exports = {
  findAll,
  findByEmail,
  createUser
};
