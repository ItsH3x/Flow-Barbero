-- ==========================================================
-- FLOW BARBERO - Esquema de Base de Datos (MySQL / MariaDB)
-- Negocios Electrónicos II
-- ==========================================================

CREATE DATABASE IF NOT EXISTS flow_barbero
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE flow_barbero;

-- 1. Clientes
CREATE TABLE clientes (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(120) NOT NULL,
    telefono_whatsapp VARCHAR(20) NOT NULL UNIQUE,
    direccion VARCHAR(255) NULL,
    puntos_flow INT NOT NULL DEFAULT 0,
    fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Barberos
CREATE TABLE barberos (
    id_barbero INT AUTO_INCREMENT PRIMARY KEY,
    nombre_artistico VARCHAR(60) NOT NULL,
    especialidad VARCHAR(100) NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE
);

-- 3. Servicios
CREATE TABLE servicios (
    id_servicio INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(40) NOT NULL UNIQUE,
    nombre VARCHAR(80) NOT NULL,
    descripcion TEXT NOT NULL,
    duracion_min INT NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    destacado BOOLEAN NOT NULL DEFAULT FALSE
);

-- 4. Productos
CREATE TABLE productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(40) NOT NULL,
    presentacion VARCHAR(60) NOT NULL,
    descripcion TEXT NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    imagen_url VARCHAR(255) NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE
);

-- 5. Pedidos
CREATE TABLE pedidos (
    id_pedido INT AUTO_INCREMENT PRIMARY KEY,
    folio VARCHAR(20) NOT NULL UNIQUE,
    id_cliente INT NOT NULL,
    tipo_entrega VARCHAR(30) NOT NULL,
    direccion_entrega VARCHAR(255) NULL,
    metodo_pago VARCHAR(50) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    costo_envio DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    total DECIMAL(10, 2) NOT NULL,
    puntos_generados INT NOT NULL DEFAULT 0,
    estado VARCHAR(30) NOT NULL DEFAULT 'Confirmado',
    fecha_creacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pedidos_cliente FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
);

-- 6. Detalle de Pedidos (Productos por pedido)
CREATE TABLE detalle_pedido (
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal_linea DECIMAL(10, 2) NOT NULL,
    CONSTRAINT fk_detalle_pedido FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
    CONSTRAINT fk_detalle_producto FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

-- 7. Citas
CREATE TABLE citas (
    id_cita INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido INT NULL,
    id_cliente INT NOT NULL,
    id_barbero INT NULL,
    id_servicio INT NOT NULL,
    fecha_hora DATETIME NOT NULL,
    estado VARCHAR(30) NOT NULL DEFAULT 'Confirmada',
    CONSTRAINT fk_citas_pedido FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido) ON DELETE SET NULL,
    CONSTRAINT fk_citas_cliente FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
    CONSTRAINT fk_citas_barbero FOREIGN KEY (id_barbero) REFERENCES barberos(id_barbero),
    CONSTRAINT fk_citas_servicio FOREIGN KEY (id_servicio) REFERENCES servicios(id_servicio)
);

-- ==========================================================
-- DATOS INICIALES (CATÁLOGOS DE FLOW BARBERO)
-- ==========================================================

INSERT INTO barberos (nombre_artistico, especialidad) VALUES
('Hex C', 'Fades de precisión y diseño contemporáneo'),
('Kaiho B', 'Barbería clásica, navaja y ritual de barba'),
('Cherry M', 'Asesoría de imagen, tijera y styling');

INSERT INTO servicios (slug, nombre, descripcion, duracion_min, precio, destacado) VALUES
('limpieza', 'Limpieza Sencilla', 'Ajuste de contornos en nuca y patillas para mantener el corte fresco.', 25, 100.00, FALSE),
('corte', 'Corte de Cabello', 'Diseño de imagen personalizado con acabado de precisión, lavado y styling.', 45, 180.00, FALSE),
('barba', 'Ritual de Barba', 'Perfilado con navaja clásica, vapor ozono, toalla caliente y bálsamo.', 35, 140.00, FALSE),
('completo', 'Servicio Completo', 'Corte de cabello premium + Ritual de barba + Exfoliación facial profunda.', 75, 300.00, TRUE);

INSERT INTO productos (nombre, categoria, presentacion, descripcion, precio, stock, imagen_url) VALUES
('Tónico Capilar Mentol', 'cabello', '150 ml', 'Estimula la circulación del cuero cabelludo con efecto fresco y vigorizante.', 195.00, 14, 'https://images.unsplash.com/photo-1574670700790-fa314ab37787'),
('Texture Powder', 'cabello', '30 g', 'Polvos de volumen instantáneo con textura y acabado 100% mate.', 260.00, 9, 'img/texture-powder.jpg'),
('Gel Transparente 360', 'barba', '200 ml', 'Visibilidad total durante el afeitado para delinear barbas con precisión.', 135.00, 18, 'https://images.unsplash.com/photo-1793413808791-20e1eeffa39a'),
('Cera de Bigote "Iron"', 'barba', '40 g', 'Fijación extrema resistente a humedad y viento.', 145.00, 11, 'https://images.unsplash.com/photo-1775126251089-328fabe262e1'),
('Perfume Midnight Oud', 'fragancias', '100 ml', 'Fragancia intensa con notas de madera quemada, cuero y ámbar.', 580.00, 6, 'img/midnight-oud.jpg'),
('Mascarilla Black Clay', 'facial', '120 g', 'Arcilla negra volcánica que extrae impurezas y cierra poros.', 240.00, 12, 'https://images.unsplash.com/photo-1623225088166-eea1cdc9775a'),
('Protector Térmico', 'cabello', '150 ml', 'Protege el cabello del calor del secador y reduce el frizz.', 190.00, 15, 'https://images.unsplash.com/photo-1793539267222-3763ab75c7b4'),
('Kit Tactical Grooming', 'fragancias', 'Set 4 piezas', 'Estuche rígido de viaje con aceite, cera, peine y tijera.', 420.00, 7, 'https://images.unsplash.com/photo-1775126251074-cd5f4cfdf7c9'),
('Jabón de Carbón Activado', 'facial', '100 g', 'Limpieza facial diaria que elimina exceso de grasa sin resecar.', 115.00, 22, 'https://images.unsplash.com/photo-1576529776507-b616e7b43f51'),
('Serum Reparador Noche', 'barba', '50 ml', 'Tratamiento nocturno que fortalece y suaviza la barba.', 310.00, 10, 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108');
