import React from 'react';
import Existing from '@datawallet/ui/screens/data-lookup/existing-request';

const ExistingContainer = ({history}) => {
  return (
    <Existing
      onCancel={() => history.push('/')}
      onContinue={email => history.push('/check-existing', {email})}
    />
  );
};

export default ExistingContainer;
