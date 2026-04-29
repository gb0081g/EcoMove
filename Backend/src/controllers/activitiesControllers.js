const getAll = require('../models/activitiesModel').getAll;

const getAllActivities = async (req, res) => {
    try{
        const activities = await getAll();
        res.json(activities);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

module.exports = {
    getAllActivities
};
