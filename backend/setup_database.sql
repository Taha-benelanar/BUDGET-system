-- Drop user if exists (to start fresh)
DROP USER IF EXISTS 'budget_app_user'@'localhost';

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS budget_manager_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user
CREATE USER 'budget_app_user'@'localhost' IDENTIFIED BY 'YASSIR2005ouh';

-- Grant all privileges
GRANT ALL PRIVILEGES ON budget_manager_db.* TO 'budget_app_user'@'localhost';

-- Flush privileges
FLUSH PRIVILEGES;

-- Show the user was created
SELECT user, host FROM mysql.user WHERE user='budget_app_user';
