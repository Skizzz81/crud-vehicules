const voituresService = require('../services/voitures');

const listVoitures = async (req, res) => {
  try {
    const voitures = await voituresService.getAllVoitures();
    res.json(voitures);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
};


const getVoitureById = async (req, res) => {
  try {
    const voitures = await voituresService.getOneVoiture(req.params.id);
    res.json(voitures);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
};


const deleteVoiture = async (req, res) => {
  try {
    const voitures = await voituresService.deleteVoiture(req.params.id);
    res.json(voitures);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
};



const createVoiture = async (req, res) => {
  try {
    const voitures = await voituresService.createVoiture(req.body);
    res.json(voitures);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
};




const updateVoiture = async (req, res) => {
  try {
    const voitures = await voituresService.updateVoiture(req.params.id, req.body);
    res.json(voitures);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
};

module.exports = {
  listVoitures,
  getVoitureById,
  deleteVoiture,
  createVoiture,
  updateVoiture
};
