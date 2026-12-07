-- Задача 14
-- Блюдо (КодБлюда, КодПродукта, НазвБлюда, КолДанногоПродуктаВБлюде)

DROP TABLE IF EXISTS dish_raw;

-- исходная ненормализованная таблица
CREATE TABLE dish_raw (
    dish_id INT NOT NULL,
    product_id INT NOT NULL,
    dish_name VARCHAR(100) NOT NULL,
    product_quantity DECIMAL(8, 2) NOT NULL,
    PRIMARY KEY (dish_id, product_id)
);

INSERT INTO dish_raw (dish_id, product_id, dish_name, product_quantity) VALUES
(1, 1, 'Пицца', 2.00),
(1, 2, 'Пицца', 1.00),
(1, 3, 'Пицца', 0.15),
(2, 4, 'Салат', 0.20),
(2, 5, 'Салат', 0.10),
(2, 1, 'Салат', 0.15),
(3, 6, 'Суп', 0.30),
(3, 4, 'Суп', 0.10);

-- приведение к 3НФ
CREATE TABLE dish (
    dish_id INT NOT NULL,
    dish_name VARCHAR(100) NOT NULL,
    PRIMARY KEY (dish_id)
);

CREATE TABLE dish_product (
    dish_id INT NOT NULL,
    product_id INT NOT NULL,
    product_quantity DECIMAL(8, 2) NOT NULL,
    PRIMARY KEY (dish_id, product_id),
    CONSTRAINT fk_dish_product_dish
        FOREIGN KEY (dish_id) REFERENCES dish (dish_id)
);

INSERT INTO dish (dish_id, dish_name)
SELECT DISTINCT dish_id, dish_name
FROM dish_raw;

INSERT INTO dish_product (dish_id, product_id, product_quantity)
SELECT dish_id, product_id, product_quantity
FROM dish_raw;

-- проверка
SELECT * FROM dish ORDER BY dish_id;

SELECT * FROM dish_product ORDER BY dish_id, product_id;

SELECT d.dish_name, dp.product_id, dp.product_quantity
FROM dish d
JOIN dish_product dp ON dp.dish_id = d.dish_id
ORDER BY d.dish_id, dp.product_id;

SELECT COUNT(*) AS raw_rows FROM dish_raw;
