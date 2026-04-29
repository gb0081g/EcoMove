const pool = require('../config/db');

const getAll = async () => {
    const [rows] = await pool.query(`SELECT 
  a.*,
  u.nome AS nome_usuario,
  u.foto AS foto_usuario,

  DATE_FORMAT(a.data_iso, '%H:%i %d/%m/%Y') AS data_formatada,

  (SELECT COUNT(*) 
   FROM eco_comentarios c 
   WHERE c.actvId = a.id) AS total_comentarios,

  (SELECT COUNT(*) 
   FROM eco_likes l 
   WHERE l.actvId = a.id) AS total_likes

FROM eco_activities a

LEFT JOIN eco_users u 
  ON u.Id = a.userId;`);
    return rows;
}

module.exports = {
    getAll
}