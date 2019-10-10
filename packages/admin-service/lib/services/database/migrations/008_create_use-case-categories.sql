CREATE TABLE ${schema}use_case_categories(
    id serial PRIMARY KEY UNIQUE,
    title text NOT NULL,
    description text NOT NULL,
    use_cases_display_order jsonb NOT NULL DEFAULT '[]'
);
