const db = require('../db/connection');

const getAllVoitures = async () => {
  const [rows] = await db.query('SELECT * FROM vehicules');
  return rows;
};

const getOneVoiture = async (id) => {
  const [rows] = await db.query('SELECT * FROM vehicules WHERE id = ?', [id]);
  return rows[0];
}

const createVoiture = async (voiture) => {
  const { plaque, marque, modele, annee, client_id } = voiture;
  const [result] = await db.query('INSERT INTO vehicules (plaque, marque, modele, annee, client_id) VALUES (?, ?, ?, ?, ?)', [plaque, marque, modele, annee, client_id]);
  return { id: result.insertId, plaque, marque, modele, annee, client_id };
}

const updateVoiture = async (id, voiture) => {
  const { plaque, marque, modele, annee, client_id } = voiture;
  await db.query('UPDATE vehicules SET plaque = ?, marque = ?, modele = ?, annee = ?, client_id = ? WHERE id = ?', [plaque, marque, modele, annee, client_id, id]);
  return { id, plaque, marque, modele, annee, client_id };
}


const deleteVoiture = async (id) => {
  await db.query('DELETE FROM vehicules WHERE id = ?', [id]);
  return { message: 'Voiture deleted' };
}


module.exports = {
  getAllVoitures,
  getOneVoiture,
  createVoiture,
  updateVoiture,
  deleteVoiture
};
