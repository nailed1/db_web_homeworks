-- 1а. общее количество клиентов
SELECT COUNT(*) AS total_clients FROM clients;

-- 1б. клиенты старше 1990 года
SELECT COUNT(*) AS older_than_1990 FROM clients WHERE dbirth < '1990-01-01';

-- 1в. клиенты с именами Thomas, Barbara, Willie
SELECT name, COUNT(*) AS clients
FROM clients
WHERE name IN ('Thomas', 'Barbara', 'Willie')
GROUP BY name
ORDER BY name;

-- 2а. количество клиентов по годам рождения
SELECT YEAR(dbirth) AS birth_year, COUNT(*) AS clients
FROM clients
GROUP BY birth_year
ORDER BY birth_year;

-- 2б. количество клиентов по годам рождения среди мужчин и женщин
SELECT YEAR(dbirth) AS birth_year,
       SUM(gender = 'M') AS male,
       SUM(gender = 'F') AS female
FROM clients
GROUP BY birth_year
ORDER BY birth_year;

-- 3. количество клиентов по месяцам рождения
SELECT MONTH(dbirth) AS month_num,
       ELT(MONTH(dbirth), 'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
           'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь') AS month_name,
       COUNT(*) AS clients
FROM clients
GROUP BY month_num, month_name
ORDER BY month_num;

-- 4а. средний возраст
SELECT ROUND(AVG(TIMESTAMPDIFF(YEAR, dbirth, CURDATE())), 1) AS avg_age
FROM clients;

-- 4б. минимальный возраст
SELECT MIN(TIMESTAMPDIFF(YEAR, dbirth, CURDATE())) AS min_age
FROM clients;

-- 4в. максимальный возраст
SELECT MAX(TIMESTAMPDIFF(YEAR, dbirth, CURDATE())) AS max_age
FROM clients;

-- 5. уникальные имена по периодам рождения
SELECT period, name
FROM (
    SELECT CASE
               WHEN dbirth >= '1960-01-01' AND dbirth < '1970-01-01' THEN '1960-1969'
               WHEN dbirth >= '1970-01-01' AND dbirth < '1980-01-01' THEN '1970-1979'
               WHEN dbirth >= '1980-01-01' AND dbirth < '1990-01-01' THEN '1980-1989'
               WHEN dbirth >= '1990-01-01' AND dbirth < '2000-01-01' THEN '1990-1999'
           END AS period,
           name
    FROM clients
    WHERE dbirth >= '1960-01-01' AND dbirth < '2000-01-01'
) AS t
GROUP BY period, name
ORDER BY period, name;

-- 6. женщины и мужчины по периодам рождения
SELECT period,
       SUM(gender = 'M') AS male,
       SUM(gender = 'F') AS female
FROM (
    SELECT CASE
               WHEN dbirth >= '1940-01-01' AND dbirth < '1950-01-01' THEN '1940-1949'
               WHEN dbirth >= '1950-01-01' AND dbirth < '1960-01-01' THEN '1950-1959'
               WHEN dbirth >= '1960-01-01' AND dbirth < '1970-01-01' THEN '1960-1969'
               WHEN dbirth >= '1970-01-01' AND dbirth < '1980-01-01' THEN '1970-1979'
           END AS period,
           gender
    FROM clients
    WHERE dbirth >= '1940-01-01' AND dbirth < '1980-01-01'
) AS t
GROUP BY period
ORDER BY period;
