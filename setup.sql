CREATE DATABASE IF NOT EXISTS chess_engine
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE chess_engine;

CREATE TABLE IF NOT EXISTS accounts (
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL,
  rating INT NOT NULL DEFAULT 0,
  wins INT UNSIGNED NOT NULL DEFAULT 0,
  losses INT UNSIGNED NOT NULL DEFAULT 0,
  is_admin BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id),
  UNIQUE KEY uq_accounts_name (name)
) ENGINE=InnoDB;

SET @add_rating = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'accounts' AND COLUMN_NAME = 'rating') = 0,
  'ALTER TABLE accounts ADD COLUMN rating INT NOT NULL DEFAULT 0',
  'SELECT 1'
);
PREPARE account_migration FROM @add_rating;
EXECUTE account_migration;
DEALLOCATE PREPARE account_migration;

SET @add_wins = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'accounts' AND COLUMN_NAME = 'wins') = 0,
  'ALTER TABLE accounts ADD COLUMN wins INT UNSIGNED NOT NULL DEFAULT 0',
  'SELECT 1'
);
PREPARE account_migration FROM @add_wins;
EXECUTE account_migration;
DEALLOCATE PREPARE account_migration;

SET @add_losses = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'accounts' AND COLUMN_NAME = 'losses') = 0,
  'ALTER TABLE accounts ADD COLUMN losses INT UNSIGNED NOT NULL DEFAULT 0',
  'SELECT 1'
);
PREPARE account_migration FROM @add_losses;
EXECUTE account_migration;
DEALLOCATE PREPARE account_migration;

SET @add_is_admin = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'accounts' AND COLUMN_NAME = 'is_admin') = 0,
  'ALTER TABLE accounts ADD COLUMN is_admin BOOLEAN NOT NULL DEFAULT FALSE',
  'SELECT 1'
);
PREPARE account_migration FROM @add_is_admin;
EXECUTE account_migration;
DEALLOCATE PREPARE account_migration;

CREATE TABLE IF NOT EXISTS game_results (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  account_id INT NOT NULL,
  player_name VARCHAR(255) NOT NULL,
  result ENUM('win', 'loss', 'draw') NOT NULL,
  difficulty TINYINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_game_results_account_id (account_id)
) ENGINE=InnoDB;
