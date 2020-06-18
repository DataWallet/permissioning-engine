import React from 'react';
import SelectRequestTypeScreen from '@datawallet/ui/screens/data-lookup/select-request-type';
import Back from '@datawallet/ui/components/back';
import Company from '../state/company';

const SelectRequestTypeContainer = ({history, location: {state}}) => {
  const {publicData} = Company.useContainer();
  const {homePageUrl} = publicData;

  const onContinueClick = requestType => {
    history.push(`/request/${requestType}`);
  };

  return (
    <>
      <Back url="/" />
      <SelectRequestTypeScreen
        companyUrl={homePageUrl}
        onContinueClick={onContinueClick}
        defaultRequestType={state && state.requestType}
        doNotSellDisabled={Boolean(publicData && publicData.doNotSellDisabled)}
        rectifyEnabled={Boolean(publicData && publicData.rectifyEnabled)}
      />
    </>
  );
};

export default SelectRequestTypeContainer;
