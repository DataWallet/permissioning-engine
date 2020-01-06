ALTER table ${schema}data_point_groups
    ADD COLUMN buyers text []  DEFAULT '{}',
    ADD COLUMN shares text []  DEFAULT '{}';
