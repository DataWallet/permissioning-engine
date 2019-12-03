export const useCaseFactory = (id, optInByDefault) => ({
  id,
  name: `Name ${id}`,
  shortDescription: `Short Description ${id}`,
  longDescription: `Long Description ${id}`,
  requiredMessage: `Required Message ${id}`,
  warningMessage: `Warning Message ${id}`,
  optInByDefault: Boolean(optInByDefault),
  useCaseCategoryId: `Use Case Category Id ${id}`,
  dataPointGroups: [
    {
      id: 'dpg1',
      name: 'Data point group dpg1',
      description: 'Description',
      ccpaPITag: 'tag',
      dataSources: [
        {id: 'ds1', description: 'Description', name: 'Data source 1'},
      ],
    },
  ],
});

export const dataPointGroupFactory = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
  externalId: `External ${id}`,
  ccpaPITag: 'ccpaPITag',
  dataSources: [],
});

export const dataSourceFactory = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
});
