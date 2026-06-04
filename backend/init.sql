CREATE DATABASE IF NOT EXISTS shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shop_db;

SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  checked TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_no VARCHAR(50) UNIQUE NOT NULL,
  user_id INT NOT NULL,
  status TINYINT DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  pay_amount DECIMAL(10,2) NOT NULL,
  pay_type VARCHAR(20),
  pay_time TIMESTAMP NULL,
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(255),
  product_image VARCHAR(500),
  price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE addresses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  consignee VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  province VARCHAR(50),
  city VARCHAR(50),
  district VARCHAR(50),
  detail_address TEXT,
  is_default TINYINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE checkin_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  checkin_date DATE NOT NULL,
  points_earned INT DEFAULT 10,
  consecutive_days INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE KEY uk_user_date (user_id, checkin_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE recharge_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  order_no VARCHAR(50) UNIQUE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  bonus DECIMAL(10,2) DEFAULT 0,
  payment_method VARCHAR(20),
  status TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE point_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  type TINYINT NOT NULL,
  points INT NOT NULL,
  description VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO categories (name, icon, parent_id, sort_order) VALUES
('phone', 'phone-o', 0, 1),
('computer', 'laptop-o', 0, 2),
('fashion', 'bag-o', 0, 3),
('food', 'gift-o', 0, 4),
('beauty', 'gem-o', 0, 5),
('home', 'home-o', 0, 6),
('hot', 'fire-o', 0, 7),
('share', 'share-o', 0, 8),
('recommend', 'thumbs-up-o', 0, 9),
('tips', 'edit-o', 0, 10),
('worth', 'star-o', 0, 11),
('discount', 'coupon-o', 0, 12),
('recharge', 'paid-o', 0, 13),
('checkin', 'calendar-check-o', 0, 14);

INSERT INTO users (username, password, nickname, avatar, phone, email, balance, points, is_admin) VALUES
('admin', '$2a$10$EixZaYbB.rK4fl8x2q7Meu6Q6D2V5fF5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q', 'admin', 'https://picsum.photos/id/100/200/200', '13800138000', 'admin@shop.com', 0, 0, 1),
('user001', '$2a$10$EixZaYbB.rK4fl8x2q7Meu6Q6D2V5fF5Q5Q5Q5Q5Q5Q5Q5Q5Q', 'user001', 'https://picsum.photos/id/101/200/200', '13800138001', 'user001@shop.com', 1000.00, 500, 0),
('test', '$2a$10$EixZaYbB.rK4fl8x2q7Meu6Q6D2V5fF5Q5Q5Q5Q5Q5Q5Q5Q5Q', 'test', 'https://picsum.photos/id/102/200/200', '13800138002', 'test@shop.com', 500.00, 200, 0);

INSERT INTO products (name, price, original_price, image, images, description, category_id, stock, sales, is_hot, is_new) VALUES
('iPhone 15 Pro Max', 9999.00, 10999.00, 'https://picsum.photos/id/1/300/300', '["https://picsum.photos/id/1/800/800","https://picsum.photos/id/2/800/800","https://picsum.photos/id/3/800/800"]', 'A17 Pro chip titanium design', 1, 100, 500, 1, 1),
('MacBook Pro 14', 16999.00, 18999.00, 'https://picsum.photos/id/4/300/300', '["https://picsum.photos/id/4/800/800","https://picsum.photos/id/5/800/800"]', 'M3 Pro chip professional', 2, 50, 200, 1, 1),
('Nike Air Jordan', 1399.00, 1699.00, 'https://picsum.photos/id/10/300/300', '["https://picsum.photos/id/10/800/800","https://picsum.photos/id/11/800/800"]', 'Classic basketball shoes', 3, 200, 1000, 1, 0),
('SK-II Essence', 2180.00, 2600.00, 'https://picsum.photos/id/20/300/300', '["https://picsum.photos/id/20/800/800","https://picsum.photos/id/21/800/800"]', 'Skincare essence hydrating', 5, 150, 800, 1, 0),
('Dyson V15', 4999.00, 5999.00, 'https://picsum.photos/id/30/300/300', '["https://picsum.photos/id/30/800/800","https://picsum.photos/id/31/800/800"]', 'Powerful suction intelligent', 6, 80, 300, 1, 1),
('Huawei Mate 60', 6999.00, 7999.00, 'https://picsum.photos/id/40/300/300', '["https://picsum.photos/id/40/800/800","https://picsum.photos/id/41/800/800"]', 'Kunlun glass satellite', 1, 120, 600, 1, 1),
('Xiaomi 14 Ultra', 6499.00, 7299.00, 'https://picsum.photos/id/50/300/300', '["https://picsum.photos/id/50/800/800","https://picsum.photos/id/51/800/800"]', 'Leica camera flagship', 1, 150, 400, 1, 1),
('ThinkPad X1', 12999.00, 14999.00, 'https://picsum.photos/id/60/300/300', '["https://picsum.photos/id/60/800/800","https://picsum.photos/id/61/800/800"]', 'Business thin laptop', 2, 60, 150, 0, 1);

SELECT 'Database initialized successfully!' as status;
