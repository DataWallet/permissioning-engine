ALTER TABLE ${schema}waiting_actions
  ADD COLUMN origin text;
ALTER TABLE ${schema}customer_requests
  ADD COLUMN origin text;
