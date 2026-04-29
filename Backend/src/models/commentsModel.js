const pool = require("../config/db");

const getAll = async () => {
    const [rows] = await pool.query('SELECT * FROM eco_comentarios');
    return rows;
}

module.exports = {
    getAll,
}