const pool = require('../config/db');

const findAll = async () => {
    const [rows] = await pool.query('SELECT * FROM eco_users');
    return rows;
} 

const createUser = async (user) => {
    const { name, email, password } = user;
    const [result] = await pool.query('INSERT INTO eco_users (name, email, password) VALUES (?, ?, ?)', [name, email, password]);
    return result.insertId;
}


module.exports = {
    findAll,
    createUser
}