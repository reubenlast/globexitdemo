-- Найти подразделение сотрудника "Сотрудник 1"
DECLARE @root_subdivision_id INT;
SELECT @root_subdivision_id = subdivision_id FROM collaborators WHERE id = 710253;

-- Рекурсивно найти все нижестоящие подразделения, исключая 100055 и 100059
WITH sub_tree AS (
    SELECT id, name, parent_id, 0 AS sub_level
    FROM subdivisions
    WHERE id = @root_subdivision_id
    UNION ALL
    SELECT s.id, s.name, s.parent_id, st.sub_level + 1
    FROM subdivisions s
    INNER JOIN sub_tree st ON s.parent_id = st.id
    WHERE s.id NOT IN (100055, 100059)
),
filtered_collaborators AS (
    SELECT 
        c.id,
        c.name,
        c.subdivision_id,
        st.name AS sub_name,
        st.sub_level
    FROM collaborators c
    INNER JOIN sub_tree st ON c.subdivision_id = st.id
    WHERE c.age < 40
),
colls_count_per_sub AS (
    SELECT 
        subdivision_id,
        COUNT(*) AS colls_count
    FROM collaborators
    GROUP BY subdivision_id
)
SELECT
    fc.id,
    fc.name,
    fc.sub_name,
    fc.subdivision_id AS sub_id,
    fc.sub_level,
    ccs.colls_count
FROM filtered_collaborators fc
LEFT JOIN colls_count_per_sub ccs ON fc.subdivision_id = ccs.subdivision_id
ORDER BY fc.sub_level ASC, fc.subdivision_id ASC;