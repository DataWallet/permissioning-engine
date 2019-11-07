const validMessages = [
  'identity/SetUserIdentity',
  'permissions/AddUseCase',
  'permissions/UpdateUseCase',
  'permissions/AddDataPointGroupRequestToUser',
  'permissions/OptInToUseCase',
  'permissions/OptOutFromUseCase',
];

const filterMessages = transaction => {
  return transaction.filter(message => validMessages.includes(message.type));
};

const buildBody = transactions => {
  const filteredTransactions = transactions
    .map(transaction => filterMessages(transaction))
    .filter(messages => messages.length > 0)
    .map(JSON.stringify);
  if (filteredTransactions.length > 0) {
    return filteredTransactions.join('\r\n');
  }
  return '';
};

export default buildBody;
