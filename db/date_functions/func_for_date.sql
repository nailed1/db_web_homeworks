-- Функции работы со временем, таблица clients

-- 1. год рождения
SELECT id, name, lastname, YEAR(dbirth) AS birth_year
FROM clients;

-- 2а. полных лет на сегодня
SELECT id, name, lastname, TIMESTAMPDIFF(YEAR, dbirth, CURDATE()) AS full_years
FROM clients;

-- 2б. возраст к концу текущего года
SELECT id, name, lastname, YEAR(CURDATE()) - YEAR(dbirth) AS age_at_year_end
FROM clients;

-- 3а. полных лет на 08.12.1992
SELECT id, name, lastname, TIMESTAMPDIFF(YEAR, dbirth, '1992-12-08') AS full_years
FROM clients
WHERE dbirth <= '1992-12-08';

-- 3б. полных лет на 15.07.2024
SELECT id, name, lastname, TIMESTAMPDIFF(YEAR, dbirth, '2024-07-15') AS full_years
FROM clients;

-- 4. ближайший день рождения
SELECT id, name, lastname, dbirth, next_birthday,
       DATEDIFF(next_birthday, CURDATE()) AS days_left
FROM (
    SELECT id, name, lastname, dbirth,
           dbirth + INTERVAL (YEAR(CURDATE()) - YEAR(dbirth)
               + (DATE_FORMAT(dbirth, '%m-%d') < DATE_FORMAT(CURDATE(), '%m-%d'))) YEAR AS next_birthday
    FROM clients
) AS nb
WHERE DATEDIFF(next_birthday, CURDATE()) BETWEEN 0 AND 6;

-- 4б. в ближайшие две недели
SELECT id, name, lastname, dbirth, next_birthday,
       DATEDIFF(next_birthday, CURDATE()) AS days_left
FROM (
    SELECT id, name, lastname, dbirth,
           dbirth + INTERVAL (YEAR(CURDATE()) - YEAR(dbirth)
               + (DATE_FORMAT(dbirth, '%m-%d') < DATE_FORMAT(CURDATE(), '%m-%d'))) YEAR AS next_birthday
    FROM clients
) AS nb
WHERE DATEDIFF(next_birthday, CURDATE()) BETWEEN 0 AND 13;

-- 4в. до конца текущего месяца
SELECT id, name, lastname, dbirth, next_birthday,
       DATEDIFF(next_birthday, CURDATE()) AS days_left
FROM (
    SELECT id, name, lastname, dbirth,
           dbirth + INTERVAL (YEAR(CURDATE()) - YEAR(dbirth)
               + (DATE_FORMAT(dbirth, '%m-%d') < DATE_FORMAT(CURDATE(), '%m-%d'))) YEAR AS next_birthday
    FROM clients
) AS nb
WHERE next_birthday <= LAST_DAY(CURDATE());
