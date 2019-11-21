import React, {useEffect} from 'react';
import {withRouter} from 'react-router';
import Explore from '@datawallet/ui/screens/data-management/explore';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';

function ExploreContainer() {
  const {
    dataPointGroups,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const {publicData} = Company.useContainer();
  useEffect(() => {
    fetchDataPointGroups();
  }, [fetchDataPointGroups]);

  return (
    <>
      <Back url="/data" />
      <Explore
        companyName={publicData.name}
        dataPointGroups={dataPointGroups || []}
      />
    </>
  );
}

export default withRouter(ExploreContainer);
