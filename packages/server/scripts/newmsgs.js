export const addUseCase = ({name, shortDescription, longDescription, sender}) => ({
    type: 'permissions/AddUseCase',
    value: {
      name,
      shortDescription,
      longDescription,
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

  export const addDataPointToUseCase = ({dataPointId, useCaseId, sender}) => ({
    type: 'permissions/AddDataPointToUseCase',
    value: {
      dataPointId,
      useCaseId,
      sender,
    },
  });

  export const addOptedOutUseCaseToUser = ({useCaseId, user, sender}) => ({
    type: 'permissions/AddOptedOutUseCaseToUser',
    value: {
      useCaseId,
      user,
      sender,
    },
  });

  export const removeOptedOutUseCaseFromUser = ({useCaseId, user, sender}) => ({
    type: 'permissions/RemoveOptedOutUseCaseFromUser',
    value: {
      useCaseId,
      user,
      sender,
    },
  });

  export const addDataPointRequestToUser = ({user, dataPointId, action, sender}) => ({
    type: 'permissions/AddDataPointRequestToUser',
    value: {
      user,
      dataPointId,
      action,
      sender,
    },
  });