
USE unihub;

-- 1. Extindem profilul utilizatorilor
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS descriere TEXT NULL,
  ADD COLUMN IF NOT EXISTS avatar_url VARCHAR(500) NULL,
  ADD COLUMN IF NOT EXISTS last_seen_at DATETIME NULL;

-- 2. Voturile pentru voluntarul lunii
CREATE TABLE IF NOT EXISTS volunteer_votes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    voter_id INT UNSIGNED NOT NULL,
    candidate_id INT UNSIGNED NOT NULL,
    month_start DATE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_vote_voter
      FOREIGN KEY (voter_id) REFERENCES users(id)
      ON DELETE CASCADE,

    CONSTRAINT fk_vote_candidate
      FOREIGN KEY (candidate_id) REFERENCES users(id)
      ON DELETE CASCADE,

    CONSTRAINT uq_monthly_vote
      UNIQUE (voter_id, month_start),

    INDEX idx_vote_candidate_month (candidate_id, month_start)
);

-- 3. Evenimentele din calendar
CREATE TABLE IF NOT EXISTS events (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    created_by INT UNSIGNED NOT NULL,
    titlu VARCHAR(150) NOT NULL,
    descriere TEXT NULL,
    locatie VARCHAR(255) NULL,
    starts_at DATETIME NOT NULL,
    ends_at DATETIME NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_event_creator
      FOREIGN KEY (created_by) REFERENCES users(id)
      ON DELETE CASCADE,

    INDEX idx_events_start (starts_at)
);

-- 4. Participanții la evenimente
CREATE TABLE IF NOT EXISTS event_participants (
    event_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    joined_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (event_id, user_id),

    CONSTRAINT fk_participant_event
      FOREIGN KEY (event_id) REFERENCES events(id)
      ON DELETE CASCADE,

    CONSTRAINT fk_participant_user
      FOREIGN KEY (user_id) REFERENCES users(id)
      ON DELETE CASCADE
);
