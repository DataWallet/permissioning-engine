ALTER TABLE ${schema}data_display_orders DROP COLUMN IF EXISTS use_cases;
ALTER TABLE ${schema}use_case_categories DROP COLUMN IF EXISTS use_cases_display_order;

ALTER TABLE ${schema}use_case_categories
    ADD COLUMN use_cases_display_order integer[] NOT NULL DEFAULT '{}';