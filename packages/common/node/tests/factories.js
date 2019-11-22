export const useCaseFactory = (id, optInByDefault) => ({
  id,
  name: `Name ${id}`,
  shortDescription: `Short Description ${id}`,
  longDescription: `Long Description ${id}`,
  requiredMessage: `Required Message ${id}`,
  warningMessage: `Warning Message ${id}`,
  optInByDefault: Boolean(optInByDefault),
  useCaseCategoryId: `Use Case Category Id ${id}`,
  dataPointGroups: [],
});

export const dataPointGroupFactory = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
  externalID: `External ${id}`,
  ccpaPITag: 'ccpaPITag',
  dataSources: [],
});

export const dataSourceFactory = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
});
