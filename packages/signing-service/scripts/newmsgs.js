export const addUseCase = ({namePhraseId, shortDescPhraseId, longDescPhraseId, sender}) => ({
    type: 'permissions/AddUseCase',
    value: {
      namePhraseId,
      shortDescPhraseId,
      longDescPhraseId,
      sender,
    },
  });
  
  export const addDataPoint = ({namePhraseId, sender}) => ({
    type: 'permissions/AddDataPoint',
    value: {
      namePhraseId,
      sender,
    },
  });