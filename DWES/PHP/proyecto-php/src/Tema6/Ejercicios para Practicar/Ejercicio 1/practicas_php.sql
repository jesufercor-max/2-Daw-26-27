DROP DATABASE IF EXISTS `practicas-php`;
CREATE DATABASE `practicas-php` DEFAULT CHARACTER SET utf8 COLLATE utf8_spanish_ci;
USE `practicas-php`;

CREATE TABLE cliente (
    dni VARCHAR(10) NOT NULL,
    nombre VARCHAR(50) NOT NULL,
    direccion VARCHAR(100) NOT NULL,
    telefono VARCHAR(15) NOT NULL,
    PRIMARY KEY (dni)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Datos de prueba
INSERT INTO cliente (dni, nombre, direccion, telefono) VALUES
('12345678A', 'Ana García López', 'Calle Mayor 12, Madrid', '600112233'),
('87654321B', 'Carlos Pérez Ruiz', 'Avenida de la Constitución 45, Sevilla', '611223344'),
('11223344C', 'Lucía Fernández Martín', 'Calle Sierpes 8, Sevilla', '622334');
