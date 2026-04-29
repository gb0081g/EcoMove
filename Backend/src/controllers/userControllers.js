const findAll = require('../models/userModel').findAll;
const createUser = require('../models/userModel').createUser;

const getAllUsers = async (req, res) => {
  try{
    const users = await findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const signInUser = async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json({ id: user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
    getAllUsers,
    signInUser
}