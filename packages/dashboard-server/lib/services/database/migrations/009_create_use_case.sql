CREATE TABLE dashboard.use_case(
    id serial PRIMARY KEY UNIQUE,
    title text NOT NULL,
    short_description text NOT NULL,
    long_description text,
    default_setting boolean NOT NULL,
    warning_message text,
    required_message text,
    use_case_category_id serial REFERENCES dashboard.use_case_categories(id) ON DELETE CASCADE
);
