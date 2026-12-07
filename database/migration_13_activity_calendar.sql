USE unihub;

-- Adaugă data și ora pentru fiecare activitate.
-- Activitățile existente rămân păstrate; vor avea data NULL până când este setată.
ALTER TABLE activitati
  ADD COLUMN IF NOT EXISTS data_activitatii DATETIME NULL AFTER titlu;

CREATE INDEX idx_activitati_data ON activitati (data_activitatii);
