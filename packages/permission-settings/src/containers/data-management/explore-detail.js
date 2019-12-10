import React, {useEffect} from 'react';
import {withRouter} from 'react-router';
import DataPointGroupDetails from '@datawallet/ui/screens/data-management/data-point-groups-details';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';
import UseCases from '../../state/use-cases';

function ExploreDetailContainer({
  match: {
    params: {dataPointGroupId},
  },
  location: {hash},
}) {
  const {useCases, fetch: fetchUseCases} = UseCases.useContainer();
  const {
    dataPointGroups,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();

  useEffect(() => {
    fetchDataPointGroups();
    fetchUseCases();
  }, [fetchDataPointGroups, fetchUseCases]);

  return (
    <>
      <Back url={hash ? hash.split('=')[1] : '/data/explore'} />
      <DataPointGroupDetails
        useCases={useCases
          .filter(uc =>
            uc.dataPointGroups.some(dpg => dpg.id === dataPointGroupId),
          )
          .map(uc => ({
            ...uc,
            optedIn:
              typeof uc.isOptedIn === 'boolean'
                ? uc.isOptedIn
                : uc.defaultSetting,
          }))}
        dataPointGroup={
          dataPointGroups.find(x => x.id === dataPointGroupId) || {}
        }
      />
    </>
  );
}

export default withRouter(ExploreDetailContainer);
