const pool = require('../config/db');

const getAllLikes = async () => {
    const [rows] = await pool.query('SELECT * FROM eco_likes');
    return rows;
}

