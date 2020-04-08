UPDATE ${schema}companies
  SET settings = settings || '{"bannerLocation": "Worldwide"}'
  WHERE settings->'bannerLocation' IS NULL;