import React, {Fragment} from 'react';

import Back from '@datawallet/ui/components/back';
import CheckEmail from '@datawallet/ui/screens/data-lookup/check-email';

const CheckEmailContainer = ({location}) => {
  return (
    <Fragment>
      <Back url="/request-form" />
      <CheckEmail email={location.state.email} />
    </Fragment>
  );
};

export default CheckEmailContainer;
