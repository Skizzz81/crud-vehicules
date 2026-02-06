const express = require('express');
const voituresController = require('../controllers/voitures');

const router = express.Router();

// Get all voitures
router.get('/', voituresController.listVoitures);

// Get voitures by id 
router.get('/:id', voituresController.getVoitureById);

// Create a new voitures
router.post('/', voituresController.createVoiture);

// Update a voitures
router.put('/:id', voituresController.updateVoiture);
// Delete a voitures
router.delete('/:id', voituresController.deleteVoiture);



module.exports = router;

