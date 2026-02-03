-- Database Schema for Akash Jewellers

CREATE DATABASE IF NOT EXISTS akash_jewellers;
USE akash_jewellers;

-- Users Table
CREATE TABLE Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mobile_number VARCHAR(15) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    age INT CHECK (age BETWEEN 18 AND 50),
    house_no VARCHAR(50),
    building_no VARCHAR(50),
    street_area VARCHAR(100),
    city VARCHAR(50),
    district VARCHAR(50),
    state VARCHAR(50),
    pin_code VARCHAR(10),
    notification_consent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE Products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    inventory_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    category ENUM('Gold', 'Silver', 'Platinum', 'Artificial', 'Makeup') NOT NULL,
    weight_grams DECIMAL(10, 2) NOT NULL,
    purity VARCHAR(50) NOT NULL, -- e.g., '22K', '24K'
    making_charges DECIMAL(10, 2) NOT NULL,
    base_price DECIMAL(10, 2) NOT NULL,
    gst_percentage DECIMAL(5, 2) DEFAULT 3.00, -- Default Gold GST
    total_price DECIMAL(10, 2) GENERATED ALWAYS AS (base_price + making_charges + (base_price + making_charges) * (gst_percentage / 100)) STORED,
    stock_quantity INT DEFAULT 0,
    warranty_info VARCHAR(255) DEFAULT '100% Product Warranty',
    description TEXT,
    image_url VARCHAR(255),
    is_trending BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table
CREATE TABLE Orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10, 2) NOT NULL,
    payment_status ENUM('Pending', 'Paid', 'Failed') DEFAULT 'Pending',
    payment_method ENUM('Razorpay', 'COD', 'UPI', 'BankTransfer') NOT NULL,
    order_status ENUM('Received', 'Processing', 'Shipped', 'Delivered', 'Cancelled') DEFAULT 'Received',
    shipping_address TEXT NOT NULL,
    gst_amount DECIMAL(10, 2),
    gps_coordinates VARCHAR(100), -- For tracking
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Order Items Table (Many-to-Many relationship)
CREATE TABLE OrderItems (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    product_id INT,
    quantity INT DEFAULT 1,
    price_at_purchase DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id),
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

-- Reviews Table
CREATE TABLE Reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT,
    user_id INT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    photo_url VARCHAR(255),
    is_verified_purchase BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES Products(product_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Support Tickets (AI & Manual)
CREATE TABLE SupportTickets (
    ticket_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    subject VARCHAR(255),
    status ENUM('Open', 'In Progress', 'Resolved', 'Closed') DEFAULT 'Open',
    priority ENUM('Low', 'Medium', 'High'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Support Messages
CREATE TABLE SupportMessages (
    message_id INT PRIMARY KEY AUTO_INCREMENT,
    ticket_id INT,
    sender ENUM('User', 'Agent', 'AI') NOT NULL,
    message_text TEXT,
    attachment_url VARCHAR(255),
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ticket_id) REFERENCES SupportTickets(ticket_id)
);
