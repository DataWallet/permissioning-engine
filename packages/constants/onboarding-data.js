export const UNCONFIRMED_REQUEST = {
  status: 'pending',
  requestType: 'delete',
  requestStatus: 'pending',
  emails: [
    {id: 'dummy@datawallet.com', status: 'confirmed'},
    {id: 'dummy@datawallet.com', status: 'pending'},
  ],
  phones: [{id: '+13224324234', status: 'confirmed'}],
  addresses: [
    {
      line1: 'Dummy address1',
      line2: 'Dummy address2',
      zip: '12345',
      state: 'DU',
      status: 'confirmed',
    },
  ],
  identity: {
    firstName: 'dummy first name',
    lastName: 'dummy last name',
    middleNames: 'dummy middle name',
  },
};

export const CONFIRMED_REQUEST = {
  status: 'pending',
  requestType: 'delete',
  requestStatus: 'pending',
  emails: [{id: 'dummy@datawallet.com', status: 'confirmed'}],
  phones: [{id: '+13224324234', status: 'confirmed'}],
  addresses: [
    {
      line1: 'Dummy address1',
      line2: 'Dummy address2',
      zip: '12345',
      state: 'DU',
      status: 'confirmed',
    },
  ],
  identity: {
    firstName: 'dummy first name',
    lastName: 'dummy last name',
    middleNames: 'dummy middle name',
  },
};
