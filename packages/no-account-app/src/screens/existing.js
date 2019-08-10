import React from 'react';
import Existing from '@datawallet/ui/screens/data-lookup/existing-request';
import {askDataResults} from '../services/data-lookup';

const ExistingContainer = ({history}) => {
  async function onContinue(email) {
    await askDataResults(email);
    history.push('/check-existing', {email});
  }

  return (
    <Existing onCancel={() => history.push('/')} onContinue={onContinue} />
  );
};

export default ExistingContainer;
