
CREATE DATABASE studentdb;

USE studentdb;

CREATE TABLE departments (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100)
);

CREATE TABLE students (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(100),
 age INT,
 department_id INT,
 FOREIGN KEY (department_id) REFERENCES departments(id)
);

INSERT INTO departments(name) VALUES
('Computer Science'),
('Mechanical'),
('Electronics');
