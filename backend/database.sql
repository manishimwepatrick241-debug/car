-- ============================================
-- SwiftWheels Fleet Management System
-- MySQL Database Schema
-- ============================================

-- Step 1: Create and use the database
CREATE DATABASE IF NOT EXISTS swiftwheels_db;
USE swiftwheels_db;

-- ============================================
-- TABLE 1: users
-- Stores login accounts (Admin or Staff)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,         -- bcrypt hashed password
  role ENUM('admin', 'staff') DEFAULT 'staff',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE 2: vehicles
-- Stores all company vehicles
-- ============================================
CREATE TABLE IF NOT EXISTS vehicles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  plate_number VARCHAR(20) NOT NULL UNIQUE,
  model VARCHAR(100) NOT NULL,
  status ENUM('active', 'inactive', 'maintenance') DEFAULT 'active',
  purchase_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE 3: drivers
-- Stores all company drivers
-- ============================================
CREATE TABLE IF NOT EXISTS drivers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  telephone VARCHAR(20) NOT NULL,
  license_number VARCHAR(50) NOT NULL UNIQUE,
  address VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE 4: trips
-- Stores all trips (links vehicle + driver)
-- ============================================
CREATE TABLE IF NOT EXISTS trips (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehicle_id INT NOT NULL,
  driver_id INT NOT NULL,
  destination VARCHAR(255) NOT NULL,
  distance DECIMAL(10, 2),               -- in kilometers
  departure_date DATE NOT NULL,
  return_date DATE,
  status ENUM('scheduled', 'ongoing', 'completed', 'cancelled') DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  -- Foreign keys link trips to vehicles and drivers
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE CASCADE
);

-- ============================================
-- TABLE 5: fuel_records
-- Stores fuel usage per vehicle
-- ============================================
CREATE TABLE IF NOT EXISTS fuel_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehicle_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,         -- liters
  cost DECIMAL(10, 2) NOT NULL,           -- in currency
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE
);
