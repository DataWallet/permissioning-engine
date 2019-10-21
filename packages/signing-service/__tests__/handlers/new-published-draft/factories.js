export const useCaseFactory = (id, optInByDefault) => ({
  id,
  name: `Name ${id}`,
  shortDescription: `Short Description ${id}`,
  longDescription: `Long Description ${id}`,
  requiredMessage: `Required Message ${id}`,
  warningMessage: `Warning Message ${id}`,
  optInByDefault: Boolean(optInByDefault),
});

export const dataPointGroupFactory = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
});
