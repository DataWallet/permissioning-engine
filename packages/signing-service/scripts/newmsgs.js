export const addUseCase = ({namePhraseId, shortDescPhraseId, longDescPhraseId, sender}) => ({
    type: 'permissions/AddUseCase',
    value: {
      namePhraseId,
      shortDescPhraseId,
      longDescPhraseId,
      sender,
    },
  });
  
  export const addDataPoint = ({name, sender}) => ({
    type: 'permissions/AddDataPoint',
    value: {
      name,
      sender,
    },
  });