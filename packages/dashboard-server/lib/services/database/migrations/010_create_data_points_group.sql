CREATE TABLE dashboard.data_points_group(
    id serial PRIMARY KEY UNIQUE,
    title text NOT NULL,
    description text NOT NULL,
    data_object_id text NOT NULL UNIQUE
);
