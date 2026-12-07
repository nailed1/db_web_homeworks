# Методы подсчета и агрегации

## Упражнение 1

### 1а. общее количество клиентов

```sql
SELECT COUNT(*) AS total_clients FROM clients;
```

| total_clients |
|---|
| 384 |

### 1б. клиенты старше 1990 года

```sql
SELECT COUNT(*) AS older_than_1990 FROM clients WHERE dbirth < '1990-01-01';
```

| older_than_1990 |
|---|
| 338 |

### 1в. клиенты с именами Thomas, Barbara, Willie

```sql
SELECT name, COUNT(*) AS clients
FROM clients
WHERE name IN ('Thomas', 'Barbara', 'Willie')
GROUP BY name
ORDER BY name;
```

| name | clients |
|---|---|
| Barbara | 2 |
| Thomas | 5 |
| Willie | 1 |

### 2а. количество клиентов по годам рождения

```sql
SELECT YEAR(dbirth) AS birth_year, COUNT(*) AS clients
FROM clients
GROUP BY birth_year
ORDER BY birth_year;
```

| birth_year | clients |
|---|---|
| 1930 | 6 |
| 1931 | 1 |
| 1932 | 6 |
| 1933 | 4 |
| 1934 | 5 |
| 1935 | 9 |
| 1936 | 6 |
| 1937 | 7 |
| 1938 | 3 |
| 1939 | 5 |
| 1940 | 4 |
| 1941 | 7 |
| 1942 | 5 |
| 1943 | 5 |
| 1944 | 3 |
| 1945 | 5 |
| 1947 | 6 |
| 1948 | 4 |
| 1949 | 7 |
| 1950 | 3 |
| 1951 | 8 |
| 1952 | 5 |
| 1953 | 4 |
| 1954 | 5 |
| 1955 | 10 |
| 1956 | 5 |
| 1957 | 6 |
| 1958 | 5 |
| 1959 | 4 |
| 1960 | 2 |
| 1961 | 7 |
| 1962 | 5 |
| 1963 | 6 |
| 1964 | 5 |
| 1965 | 10 |
| 1966 | 4 |
| 1967 | 12 |
| 1968 | 10 |
| 1969 | 4 |
| 1970 | 6 |
| 1971 | 5 |
| 1972 | 12 |
| 1973 | 9 |
| 1974 | 5 |
| 1975 | 5 |
| 1976 | 5 |
| 1977 | 5 |
| 1978 | 4 |
| 1979 | 7 |
| 1980 | 3 |
| 1981 | 8 |
| 1982 | 9 |
| 1983 | 4 |
| 1984 | 4 |
| 1985 | 7 |
| 1986 | 7 |
| 1987 | 3 |
| 1988 | 6 |
| 1989 | 6 |
| 1990 | 2 |
| 1991 | 4 |
| 1992 | 5 |
| 1993 | 6 |
| 1994 | 2 |
| 1995 | 2 |
| 1996 | 10 |
| 1997 | 6 |
| 1998 | 5 |
| 1999 | 4 |

### 2б. количество клиентов по годам рождения среди мужчин и женщин

```sql
SELECT YEAR(dbirth) AS birth_year,
       SUM(gender = 'M') AS male,
       SUM(gender = 'F') AS female
FROM clients
GROUP BY birth_year
ORDER BY birth_year;
```

| birth_year | male | female |
|---|---|---|
| 1930 | 5 | 1 |
| 1931 | 1 | 0 |
| 1932 | 3 | 3 |
| 1933 | 2 | 2 |
| 1934 | 3 | 2 |
| 1935 | 3 | 6 |
| 1936 | 4 | 2 |
| 1937 | 4 | 3 |
| 1938 | 2 | 1 |
| 1939 | 0 | 5 |
| 1940 | 3 | 1 |
| 1941 | 3 | 4 |
| 1942 | 3 | 2 |
| 1943 | 4 | 1 |
| 1944 | 3 | 0 |
| 1945 | 2 | 3 |
| 1947 | 2 | 4 |
| 1948 | 2 | 2 |
| 1949 | 6 | 1 |
| 1950 | 2 | 1 |
| 1951 | 4 | 4 |
| 1952 | 3 | 2 |
| 1953 | 2 | 2 |
| 1954 | 3 | 2 |
| 1955 | 6 | 4 |
| 1956 | 2 | 3 |
| 1957 | 2 | 4 |
| 1958 | 3 | 2 |
| 1959 | 1 | 3 |
| 1960 | 1 | 1 |
| 1961 | 7 | 0 |
| 1962 | 2 | 3 |
| 1963 | 5 | 1 |
| 1964 | 5 | 0 |
| 1965 | 5 | 5 |
| 1966 | 2 | 2 |
| 1967 | 7 | 5 |
| 1968 | 4 | 6 |
| 1969 | 2 | 2 |
| 1970 | 3 | 3 |
| 1971 | 2 | 3 |
| 1972 | 5 | 7 |
| 1973 | 5 | 4 |
| 1974 | 3 | 2 |
| 1975 | 1 | 4 |
| 1976 | 1 | 4 |
| 1977 | 3 | 2 |
| 1978 | 2 | 2 |
| 1979 | 5 | 2 |
| 1980 | 2 | 1 |
| 1981 | 4 | 4 |
| 1982 | 4 | 5 |
| 1983 | 3 | 1 |
| 1984 | 4 | 0 |
| 1985 | 4 | 3 |
| 1986 | 5 | 2 |
| 1987 | 2 | 1 |
| 1988 | 4 | 2 |
| 1989 | 2 | 4 |
| 1990 | 0 | 2 |
| 1991 | 1 | 3 |
| 1992 | 4 | 1 |
| 1993 | 5 | 1 |
| 1994 | 1 | 1 |
| 1995 | 0 | 2 |
| 1996 | 7 | 3 |
| 1997 | 4 | 2 |
| 1998 | 2 | 3 |
| 1999 | 1 | 3 |

### 3. количество клиентов по месяцам рождения

```sql
SELECT MONTH(dbirth) AS month_num,
       ELT(MONTH(dbirth), 'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
           'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь') AS month_name,
       COUNT(*) AS clients
FROM clients
GROUP BY month_num, month_name
ORDER BY month_num;
```

| month_num | month_name | clients |
|---|---|---|
| 1 | январь | 34 |
| 2 | февраль | 29 |
| 3 | март | 34 |
| 4 | апрель | 36 |
| 5 | май | 39 |
| 6 | июнь | 27 |
| 7 | июль | 39 |
| 8 | август | 36 |
| 9 | сентябрь | 27 |
| 10 | октябрь | 26 |
| 11 | ноябрь | 31 |
| 12 | декабрь | 26 |

### 4а. средний возраст

```sql
SELECT ROUND(AVG(TIMESTAMPDIFF(YEAR, dbirth, CURDATE())), 1) AS avg_age
FROM clients;
```

| avg_age |
|---|
| 61.0 |

### 4б. минимальный возраст

```sql
SELECT MIN(TIMESTAMPDIFF(YEAR, dbirth, CURDATE())) AS min_age
FROM clients;
```

| min_age |
|---|
| 27 |

### 4в. максимальный возраст

```sql
SELECT MAX(TIMESTAMPDIFF(YEAR, dbirth, CURDATE())) AS max_age
FROM clients;
```

| max_age |
|---|
| 96 |

### 5. уникальные имена по периодам рождения

```sql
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
```

| period | name |
|---|---|
| 1960-1969 | Ahti |
| 1960-1969 | Alan |
| 1960-1969 | Alec |
| 1960-1969 | Amos |
| 1960-1969 | Amy |
| 1960-1969 | Arthur |
| 1960-1969 | Barbara |
| 1960-1969 | Bennie |
| 1960-1969 | Betty |
| 1960-1969 | Beverly |
| 1960-1969 | Bryan |
| 1960-1969 | Carrie |
| 1960-1969 | Cheryl |
| 1960-1969 | Christopher |
| 1960-1969 | Clark |
| 1960-1969 | Clinton |
| 1960-1969 | David |
| 1960-1969 | Donna |
| 1960-1969 | Douglas |
| 1960-1969 | Elidia |
| 1960-1969 | Elizabeth |
| 1960-1969 | Enid |
| 1960-1969 | Ethel |
| 1960-1969 | Francine |
| 1960-1969 | Irene |
| 1960-1969 | Jeff |
| 1960-1969 | Jeffrey |
| 1960-1969 | Jim |
| 1960-1969 | John |
| 1960-1969 | Jonas |
| 1960-1969 | Joseph |
| 1960-1969 | Juri |
| 1960-1969 | Kenneth |
| 1960-1969 | Kevin |
| 1960-1969 | Kristel |
| 1960-1969 | Kurt |
| 1960-1969 | Lewis |
| 1960-1969 | Linda |
| 1960-1969 | Loretta |
| 1960-1969 | Michael |
| 1960-1969 | Michelle |
| 1960-1969 | Nicholas |
| 1960-1969 | Olive |
| 1960-1969 | Phyllis |
| 1960-1969 | Ronald |
| 1960-1969 | Rosemary |
| 1960-1969 | Ruth |
| 1960-1969 | Sharon |
| 1960-1969 | Sirje |
| 1960-1969 | Sten |
| 1960-1969 | Steven |
| 1960-1969 | Susan |
| 1960-1969 | Terry |
| 1960-1969 | Thomas |
| 1960-1969 | Walter |
| 1970-1979 | Allison |
| 1970-1979 | Anne |
| 1970-1979 | Austin |
| 1970-1979 | Brandon |
| 1970-1979 | Carol |
| 1970-1979 | Charles |
| 1970-1979 | Christine |
| 1970-1979 | Christopher |
| 1970-1979 | Clarissa |
| 1970-1979 | Cora |
| 1970-1979 | Corinna |
| 1970-1979 | Daniel |
| 1970-1979 | Dennis |
| 1970-1979 | Devin |
| 1970-1979 | Dianne |
| 1970-1979 | Eddie |
| 1970-1979 | Erica |
| 1970-1979 | Ester |
| 1970-1979 | Ethel |
| 1970-1979 | Inge |
| 1970-1979 | Jan |
| 1970-1979 | Janet |
| 1970-1979 | Janice |
| 1970-1979 | Jean |
| 1970-1979 | Jeffrey |
| 1970-1979 | Jennifer |
| 1970-1979 | Jessica |
| 1970-1979 | Jesus |
| 1970-1979 | Kaarel |
| 1970-1979 | Kaja |
| 1970-1979 | Karen |
| 1970-1979 | Kati |
| 1970-1979 | Kellie |
| 1970-1979 | Kelly |
| 1970-1979 | Krista |
| 1970-1979 | Lawrence |
| 1970-1979 | Marcus |
| 1970-1979 | Mari |
| 1970-1979 | Maria |
| 1970-1979 | Mart |
| 1970-1979 | Michael |
| 1970-1979 | Micheal |
| 1970-1979 | Nancy |
| 1970-1979 | Nicholas |
| 1970-1979 | Patrick |
| 1970-1979 | Peep |
| 1970-1979 | Priit |
| 1970-1979 | Randy |
| 1970-1979 | Rick |
| 1970-1979 | Ricky |
| 1970-1979 | Robert |
| 1970-1979 | Ruby |
| 1970-1979 | Scott |
| 1970-1979 | Shirley |
| 1970-1979 | Siret |
| 1970-1979 | Tammy |
| 1970-1979 | Tara |
| 1970-1979 | Terry |
| 1970-1979 | Tom |
| 1970-1979 | Whitney |
| 1980-1989 | Alan |
| 1980-1989 | Arthur |
| 1980-1989 | Beverly |
| 1980-1989 | Brandi |
| 1980-1989 | Carly |
| 1980-1989 | Charles |
| 1980-1989 | Chase |
| 1980-1989 | Cindy |
| 1980-1989 | David |
| 1980-1989 | Dawn |
| 1980-1989 | Donna |
| 1980-1989 | Douglas |
| 1980-1989 | Eric |
| 1980-1989 | Frank |
| 1980-1989 | Glenda |
| 1980-1989 | Guillermo |
| 1980-1989 | Humberto |
| 1980-1989 | Irving |
| 1980-1989 | Janet |
| 1980-1989 | Jason |
| 1980-1989 | Jennifer |
| 1980-1989 | Jerry |
| 1980-1989 | Jesus |
| 1980-1989 | Joan |
| 1980-1989 | Jodie |
| 1980-1989 | John |
| 1980-1989 | Kimberly |
| 1980-1989 | Korey |
| 1980-1989 | Linda |
| 1980-1989 | Lucile |
| 1980-1989 | Lupe |
| 1980-1989 | Mary |
| 1980-1989 | Michael |
| 1980-1989 | Miranda |
| 1980-1989 | Ray |
| 1980-1989 | Raymond |
| 1980-1989 | Renae |
| 1980-1989 | Richard |
| 1980-1989 | Rick |
| 1980-1989 | Robert |
| 1980-1989 | Ronald |
| 1980-1989 | Rosemary |
| 1980-1989 | Sam |
| 1980-1989 | Samuel |
| 1980-1989 | Sandra |
| 1980-1989 | Stephen |
| 1980-1989 | Steven |
| 1980-1989 | Thomas |
| 1980-1989 | Tom |
| 1980-1989 | Tomasa |
| 1980-1989 | Willie |
| 1980-1989 | Zenaida |
| 1990-1999 | Alphonso |
| 1990-1999 | Anthony |
| 1990-1999 | Betsy |
| 1990-1999 | Booker |
| 1990-1999 | Brandy |
| 1990-1999 | Carl |
| 1990-1999 | Christian |
| 1990-1999 | Christine |
| 1990-1999 | Clarice |
| 1990-1999 | Connie |
| 1990-1999 | Curtis |
| 1990-1999 | Deborah |
| 1990-1999 | Edward |
| 1990-1999 | Elise |
| 1990-1999 | Elsie |
| 1990-1999 | Emily |
| 1990-1999 | Evelyn |
| 1990-1999 | Fred |
| 1990-1999 | George |
| 1990-1999 | Goldie |
| 1990-1999 | James |
| 1990-1999 | Janet |
| 1990-1999 | Jeffrey |
| 1990-1999 | Jodie |
| 1990-1999 | John |
| 1990-1999 | Jonathan |
| 1990-1999 | Jose |
| 1990-1999 | Keith |
| 1990-1999 | Laura |
| 1990-1999 | Lowell |
| 1990-1999 | Marie |
| 1990-1999 | Merlin |
| 1990-1999 | Morgan |
| 1990-1999 | Peggy |
| 1990-1999 | Penny |
| 1990-1999 | Rae |
| 1990-1999 | Raymond |
| 1990-1999 | Reina |
| 1990-1999 | Richard |
| 1990-1999 | Robert |
| 1990-1999 | Salvatore |
| 1990-1999 | Sherrie |
| 1990-1999 | Stephen |
| 1990-1999 | Tom |

### 6. женщины и мужчины по периодам рождения

```sql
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
```

| period | male | female |
|---|---|---|
| 1940-1949 | 28 | 18 |
| 1950-1959 | 28 | 27 |
| 1960-1969 | 40 | 25 |
| 1970-1979 | 30 | 33 |

## Упражнение 2

```sql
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
```
