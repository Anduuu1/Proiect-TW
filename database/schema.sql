
-- Schema UniHub - Etapa 11: Autentificare JWT

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS unihub
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE unihub;

-- Ștergerea tabelelor existente pentru inițializare
DROP TABLE IF EXISTS activitati;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

-- Tabela utilizatorilor
CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    parola_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela categoriilor
CREATE TABLE categorii (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(50) NOT NULL UNIQUE
);

-- Tabela activităților
CREATE TABLE activitati (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    categorie_id INT UNSIGNED NULL,
    titlu VARCHAR(100) NOT NULL,
    gata BOOLEAN NOT NULL DEFAULT FALSE,
    prioritate ENUM('mica', 'medie', 'mare') NOT NULL DEFAULT 'medie',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_activitati_user
      FOREIGN KEY (user_id) REFERENCES users(id)
      ON DELETE CASCADE,

    CONSTRAINT fk_activitati_categorie
      FOREIGN KEY (categorie_id) REFERENCES categorii(id)
      ON DELETE SET NULL,

    INDEX idx_activitati_user (user_id)
);

-- Categorii inițiale
INSERT INTO categorii (nume) VALUES
('Facultate'),
('Personal'),
('Voluntariat');

-- Utilizatori demo
-- Parola pentru amândoi: parola123
-- Hash bcrypt cu cost 10

INSERT INTO users (id, nume, email, parola_hash) VALUES
(
    1,
    'Ana Demo',
    'ana@unihub.local',
    '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'
),
(
    2,
    'Bogdan Demo',
    'bogdan@unihub.local',
    '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'
);

-- Activitățile Anei
INSERT INTO activitati (user_id, categorie_id, titlu, gata, prioritate) VALUES
(1, 1, 'Atelier de React', FALSE, 'mare'),
(1, 1, 'Hackathon CodeSprint', TRUE, 'medie'),
(1, 3, 'Seara de board games', FALSE, 'mica');

-- Activitățile lui Bogdan
INSERT INTO activitati (user_id, categorie_id, titlu, gata, prioritate) VALUES
(2, 2, 'Pregătire pentru facultate', FALSE, 'mare'),
(2, NULL, 'Organizare eveniment', FALSE, 'medie');
