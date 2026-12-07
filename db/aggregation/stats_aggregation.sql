-- 2а. сумма хитов и загрузок по дням
SELECT date, SUM(hits) AS hits, SUM(loads) AS loads
FROM stats
GROUP BY date
ORDER BY date;

-- 2б. сумма хитов и загрузок по странам
SELECT country, SUM(hits) AS hits, SUM(loads) AS loads
FROM stats
GROUP BY country
ORDER BY country;

-- 2в. сумма хитов и загрузок по дням и странам
SELECT date, country, SUM(hits) AS hits, SUM(loads) AS loads
FROM stats
GROUP BY date, country
ORDER BY date, country;

-- 3а. среднее число хитов по дням
SELECT date, ROUND(AVG(hits), 2) AS avg_hits
FROM stats
GROUP BY date
ORDER BY date;

-- 3б. среднее число хитов по странам
SELECT country, ROUND(AVG(hits), 2) AS avg_hits
FROM stats
GROUP BY country
ORDER BY country;

-- 4а. среднее число загрузок по дням
SELECT date, ROUND(AVG(loads), 2) AS avg_loads
FROM stats
GROUP BY date
ORDER BY date;

-- 4б. среднее число загрузок по странам
SELECT country, ROUND(AVG(loads), 2) AS avg_loads
FROM stats
GROUP BY country
ORDER BY country;

-- 5а. максимум и минимум загрузок по дням
SELECT date, MAX(loads) AS max_loads, MIN(loads) AS min_loads
FROM stats
GROUP BY date
ORDER BY date;

-- 5б. максимум и минимум загрузок по странам
SELECT country, MAX(loads) AS max_loads, MIN(loads) AS min_loads
FROM stats
GROUP BY country
ORDER BY country;

-- 6. конверсия по дням
SELECT date, ROUND(SUM(hits) / NULLIF(SUM(loads), 0), 4) AS conversion
FROM stats
GROUP BY date
ORDER BY date;

-- 7. день с максимальной конверсией
SELECT date, ROUND(SUM(hits) / NULLIF(SUM(loads), 0), 4) AS conversion
FROM stats
GROUP BY date
ORDER BY conversion DESC
LIMIT 1;

-- 8. топ-5 стран по конверсии
SELECT country, ROUND(SUM(hits) / NULLIF(SUM(loads), 0), 4) AS conversion
FROM stats
GROUP BY country
ORDER BY conversion DESC
LIMIT 5;
