const { getAll } = require("../models/commentsModel");

const getAllcomments = async (req, res) => {
    try{
        const comments = await getAll();
        res.json(comments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


module.exports = {
    getAllcomments,
    
}