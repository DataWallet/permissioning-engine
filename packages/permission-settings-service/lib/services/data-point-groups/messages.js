// eslint-disable-next-line import/prefer-default-export
export const addDataPointGroups = ({dataPointGroups, sender}) => ({
  type: 'permissions/AddDataPointGroups',
  value: {
    dataPointGroups,
    sender,
  },
});
