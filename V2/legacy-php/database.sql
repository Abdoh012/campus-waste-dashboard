CREATE DATABASE IF NOT EXISTS green_campus CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE green_campus;

CREATE TABLE IF NOT EXISTS students (
  student_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  academic_number VARCHAR(30) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  program_name VARCHAR(150) NOT NULL,
  department_id INT UNSIGNED NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS wallets (
  wallet_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  student_id INT UNSIGNED NOT NULL UNIQUE,
  balance INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_wallet_student FOREIGN KEY (student_id) REFERENCES students(student_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS recycling_transactions (
  recycling_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  student_id INT UNSIGNED NOT NULL,
  status ENUM('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  weight_kg DECIMAL(8,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_recycling_student_status (student_id, status),
  CONSTRAINT fk_recycling_student FOREIGN KEY (student_id) REFERENCES students(student_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS material_transactions (
  transaction_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  student_id INT UNSIGNED NOT NULL,
  status ENUM('reserved','completed','cancelled') NOT NULL DEFAULT 'reserved',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_material_student_status (student_id, status),
  CONSTRAINT fk_material_student FOREIGN KEY (student_id) REFERENCES students(student_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS points_ledger (
  ledger_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  student_id INT UNSIGNED NOT NULL,
  activity_type VARCHAR(50) NOT NULL,
  description VARCHAR(255) NOT NULL,
  points_change INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_ledger_student_created (student_id, created_at),
  CONSTRAINT fk_ledger_student FOREIGN KEY (student_id) REFERENCES students(student_id)
) ENGINE=InnoDB;

-- Demo record only. Replace with real LMS-sourced student data during integration.
INSERT INTO students (student_id, academic_number, full_name, program_name, department_id)
VALUES (1, 'STU1001', 'Demo Student', 'Information Technology Program', 1)
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

INSERT INTO wallets (student_id, balance)
VALUES (1, 250)
ON DUPLICATE KEY UPDATE balance = VALUES(balance);

INSERT INTO recycling_transactions (student_id, status, weight_kg)
SELECT 1, 'confirmed', 1.50 WHERE NOT EXISTS
(SELECT 1 FROM recycling_transactions WHERE student_id = 1);

INSERT INTO material_transactions (student_id, status)
SELECT 1, 'completed' WHERE NOT EXISTS
(SELECT 1 FROM material_transactions WHERE student_id = 1);

INSERT INTO points_ledger (student_id, activity_type, description, points_change)
SELECT 1, 'recycling', 'Demo recycling activity', 50 WHERE NOT EXISTS
(SELECT 1 FROM points_ledger WHERE student_id = 1);
