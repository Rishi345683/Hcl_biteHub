-- Create Database
CREATE DATABASE IF NOT EXISTS BiteHub;
USE BiteHub;

-- Users Table
CREATE TABLE Users (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE Products (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Category VARCHAR(50) NOT NULL, -- Pizza, Drink, Bread
    Brand VARCHAR(100),
    Packaging VARCHAR(100),
    Price DECIMAL(10, 2) NOT NULL,
    Stock INT NOT NULL DEFAULT 0,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table
CREATE TABLE Orders (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    UserId INT NOT NULL,
    TotalAmount DECIMAL(10, 2) NOT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserId) REFERENCES Users(Id)
);

-- OrderItems Table
CREATE TABLE OrderItems (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    OrderId INT NOT NULL,
    ProductId INT NOT NULL,
    Quantity INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES Orders(Id),
    FOREIGN KEY (ProductId) REFERENCES Products(Id)
);

-- Insert Sample Products
INSERT INTO Products (Name, Category, Brand, Packaging, Price, Stock) VALUES
('Margherita Pizza', 'Pizza', 'PizzaCo', 'Box', 8.99, 50),
('Pepperoni Pizza', 'Pizza', 'PizzaCo', 'Box', 10.99, 45),
('Veggie Pizza', 'Pizza', 'PizzaCo', 'Box', 9.99, 40),
('Coca Cola', 'Drink', 'CocaCola', 'Bottle 500ml', 2.49, 100),
('Sprite', 'Drink', 'Sprite', 'Bottle 500ml', 2.49, 80),
('Orange Juice', 'Drink', 'FreshJuice', 'Bottle 500ml', 3.99, 60),
('Whole Wheat Bread', 'Bread', 'BakeryPlus', 'Loaf', 3.99, 75),
('White Bread', 'Bread', 'BakeryPlus', 'Loaf', 2.99, 90),
('Italian Bread', 'Bread', 'PaniBakery', 'Loaf', 4.99, 35);
