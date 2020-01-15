CREATE TABLE ${schema}business_categories (
  id uuid PRIMARY KEY UNIQUE,
  company_id uuid NOT NULL REFERENCES ${schema}companies(id),
  title text ,
  description text
);
