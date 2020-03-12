ALTER TABLE ${schema}subscriptions
    ADD COLUMN cancel_at_period_end BOOLEAN DEFAULT FALSE,
    ADD COLUMN current_period_end TIMESTAMP WITH TIME ZONE,
    ADD COLUMN canceled_at TIMESTAMP WITH TIME ZONE;