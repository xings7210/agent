CREATE DATABASE IF NOT EXISTS shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shop_db;
SET NAMES utf8mb4;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS point_records;
DROP TABLE IF EXISTS recharge_records;
DROP TABLE IF EXISTS checkin_records;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS addresses;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(255),
  parent_id INT DEFAULT 0,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  nickname VARCHAR(100),
  avatar VARCHAR(500),
  phone VARCHAR(20),
  email VARCHAR(100),
  balance DECIMAL(10,2) DEFAULT 0,
  points INT DEFAULT 0,
  is_admin TINYINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  image VARCHAR(500),
  images TEXT,
  description VARCHAR(500),
  category_id INT,
  stock INT DEFAULT 0,
  sales INT DEFAULT 0,
  is_hot TINYINT DEFAULT 0,
  is_new TINYINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO categories (name, icon, parent_id, sort_order) VALUES
('phone', 'phone-o', 0, 1),
('computer', 'laptop-o', 0, 2),
('fashion', 'bag-o', 0, 3),
('food', 'gift-o', 0, 4),
('beauty', 'gem-o', 0, 5),
('home', 'home-o', 0, 6);

INSERT INTO users (username, password, nickname, balance, points, is_admin) VALUES
('admin', '$2a$10$EixZaYbB.rK4fl8x2q7Meu6Q6D2V5fF5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q', 'admin', 0, 0, 1),
('test', '$2a$10$EixZaYbB.rK4fl8x2q7Meu6Q6D2V5fF5Q5Q5Q5Q5Q5Q5Q5Q5Q', 'test', 500.00, 200, 0);

INSERT INTO products (name, price, original_price, image, description, category_id, stock, sales, is_hot, is_new) VALUES
('iPhone 15 Pro Max', 9999.00, 10999.00, 'https://picsum.photos/id/1/300/300', 'A17 Pro chip titanium design', 1, 100, 500, 1, 1),
('MacBook Pro 14', 16999.00, 18999.00, 'https://picsum.photos/id/4/300/300', 'M3 Pro chip professional', 2, 50, 200, 1, 1),
('Nike Air Jordan', 1399.00, 1699.00, 'https://picsum.photos/id/10/300/300', 'Classic basketball shoes', 3, 200, 1000, 1, 0),
('SK-II Essence', 2180.00, 2600.00, 'https://picsum.photos/id/20/300/300', 'Skincare essence hydrating', 5, 150, 800, 1, 0),
('Dyson V15', 4999.00, 5999.00, 'https://picsum.photos/id/30/300/300', 'Powerful suction intelligent', 6, 80, 300, 1, 1),
('Huawei Mate 60', 6999.00, 7999.00, 'https://picsum.photos/id/40/300/300', 'Kunlun glass satellite', 1, 120, 600, 1, 1),
('Xiaomi 14 Ultra', 6499.00, 7299.00, 'https://picsum.photos/id/50/300/300', 'Leica camera flagship', 1, 150, 400, 1, 1),
('ThinkPad X1', 12999.00, 14999.00, 'https://picsum.photos/id/60/300/300', 'Business thin laptop', 2, 60, 150, 0, 1);

SELECT 'Setup completed!' AS status;
