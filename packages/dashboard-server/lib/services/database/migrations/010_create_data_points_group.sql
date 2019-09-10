CREATE TABLE data_points_group(
    id serial PRIMARY KEY UNIQUE,
    title text NOT NULL,
    description text NOT NULL,
    use_case_id INT NULL REFERENCES use_case(id)
);
