export const useCaseFactory = (id, optInByDefault) => ({
  id,
  name: `Name ${id}`,
  shortDescription: `Short Description ${id}`,
  longDescription: `Long Description ${id}`,
  requiredMessage: `Required Message ${id}`,
  warningMessage: `Warning Message ${id}`,
  optInByDefault: Boolean(optInByDefault),
  useCaseCategoryId: `Use Case Category Id ${id}`,
  dataPointGroups: ['dpg1'],
});

export const dataPointGroupFactory = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
  externalId: `External ${id}`,
  ccpaPITag: 'ccpaPITag',
  dataSources: ['ds1'],
});

export const dataSourceFactory = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
});
