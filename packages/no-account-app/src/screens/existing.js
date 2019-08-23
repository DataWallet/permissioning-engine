import React, {Fragment} from 'react';

import Back from '@datawallet/ui/components/back';
import Existing from '@datawallet/ui/screens/data-lookup/existing-request';

import {askDataResults} from '../services/data-lookup';

const ExistingContainer = ({history}) => {
  async function onContinue(email) {
    await askDataResults(email);
    history.push('/check-existing', {email});
  }

  return (
    <Fragment>
      <Back url="/" />
      <Existing onCancel={() => history.push('/')} onContinue={onContinue} />
    </Fragment>
  );
};

export default ExistingContainer;
