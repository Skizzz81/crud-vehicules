-- Create database for garage management
CREATE DATABASE IF NOT EXISTS crud_app;
USE crud_app;

-- Table des clients
CREATE TABLE IF NOT EXISTS clients (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  telephone VARCHAR(20),
  PRIMARY KEY (id)
);

-- Table des véhicules
CREATE TABLE IF NOT EXISTS vehicules (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  plaque VARCHAR(20) UNIQUE NOT NULL,
  marque VARCHAR(50) NOT NULL,
  modele VARCHAR(50) NOT NULL,
  annee INT(4),
  client_id INT UNSIGNED,
  PRIMARY KEY (id),
  FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE SET NULL
);

-- Insertion de quelques données de test
INSERT IGNORE INTO clients (nom, prenom, email, telephone) VALUES
('Dupont', 'Jean', 'jean.dupont@email.com', '0123456789'),
('Martin', 'Sophie', 'sophie.martin@email.com', '0987654321'),
('Bernard', 'Pierre', 'pierre.bernard@email.com', '0567890123');

INSERT IGNORE INTO vehicules (plaque, marque, modele, annee, client_id) VALUES
('AB-123-CD', 'Peugeot', '308', 2020, 1),
('EF-456-GH', 'Renault', 'Clio', 2019, 2),
('IJ-789-KL', 'Citroën', 'C3', 2021, 1),
('MN-012-OP', 'Volkswagen', 'Golf', 2018, NULL);
