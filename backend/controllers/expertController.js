const store = require('../models/store');

const getExperts = async (req, res) => {
  res.json(store.experts);
};

const getExpertById = async (req, res) => {
  const expert = store.experts.find(e => e._id === req.params.id);
  if (!expert) return res.status(404).json({ message: 'Expert not found' });
  res.json(expert);
};

module.exports = { getExperts, getExpertById };
