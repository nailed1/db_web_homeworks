-- Работа со строками, таблица clients

-- 1а
SELECT id, UPPER(name) AS name_upper, UPPER(lastname) AS lastname_upper
FROM clients;

-- 1б
SELECT id, LOWER(name) AS name_lower, LOWER(lastname) AS lastname_lower
FROM clients;

-- 2
SELECT CONCAT(name, ' ', lastname) AS full_name,
       CONCAT(LEFT(phone, 3), REPEAT('*', CHAR_LENGTH(phone) - 4), RIGHT(phone, 1)) AS phone_number
FROM clients;

-- 3
SELECT CONCAT(LEFT(name, 1), '. ', lastname) AS full_name
FROM clients
WHERE lastname LIKE '%tt%' OR lastname LIKE '%ss%' OR lastname LIKE '%ll%';

-- 4а, начинаются на 586
SELECT id, phone FROM clients WHERE phone LIKE '586%';
SELECT id, phone FROM clients WHERE LEFT(phone, 3) = '586';
SELECT id, phone FROM clients WHERE SUBSTRING(phone, 1, 3) = '586';
SELECT id, phone FROM clients WHERE LOCATE('586', phone) = 1;
SELECT id, phone FROM clients WHERE phone REGEXP '^586';

-- 4б, содержат 657
SELECT id, phone FROM clients WHERE phone LIKE '%657%';
SELECT id, phone FROM clients WHERE LOCATE('657', phone) > 0;
SELECT id, phone FROM clients WHERE INSTR(phone, '657') > 0;
SELECT id, phone FROM clients WHERE POSITION('657' IN phone) > 0;
SELECT id, phone FROM clients WHERE phone REGEXP '657';

-- 4в, заканчиваются на 707
SELECT id, phone FROM clients WHERE phone LIKE '%707';
SELECT id, phone FROM clients WHERE RIGHT(phone, 3) = '707';
SELECT id, phone FROM clients WHERE SUBSTRING(phone, -3) = '707';
SELECT id, phone FROM clients WHERE phone REGEXP '707$';
