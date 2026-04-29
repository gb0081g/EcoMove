const pool = require('../config/db');

const getAll = async () => {
    const [rows] = await pool.query(`SELECT 
  a.*,
  DATE_FORMAT(a.data_iso, '%H:%i %d/%m/%Y') AS data_formatada,

  (SELECT COUNT(*) 
   FROM eco_comentarios c 
   WHERE c.actvId = a.id) AS total_comentarios,

  (SELECT COUNT(*) 
   FROM eco_likes l 
   WHERE l.actvId = a.id) AS total_likes

FROM eco_activities a;`);
    return rows;
}

module.exports = {
    getAll
}