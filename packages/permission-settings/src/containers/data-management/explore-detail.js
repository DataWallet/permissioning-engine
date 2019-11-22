import React, {useEffect} from 'react';
import {withRouter} from 'react-router';
import DataPointGroupDetails from '@datawallet/ui/screens/data-management/data-point-groups-details';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';

function ExploreDetailContainer({
  match: {
    params: {dataPointGroupId},
  },
}) {
  const {
    dataPointGroups,
    fetch: fetchDataPointGroups,
    useCases,
    fetchUseCases,
  } = DataPointGroups.useContainer();
  useEffect(() => {
    fetchDataPointGroups();
    fetchUseCases({dataPointGroupId});
  }, [fetchDataPointGroups, fetchUseCases, dataPointGroupId]);

  return (
    <>
      <Back url="/data/explore" />
      <DataPointGroupDetails
        useCases={useCases
          .filter(x => !x.retired)
          .filter(uc =>
            uc.dataPointGroups.some(dpg => dpg.id === dataPointGroupId),
          )}
        dataPointGroup={
          dataPointGroups.find(dpg => dpg.id === dataPointGroupId) || {}
        }
      />
    </>
  );
}

export default withRouter(ExploreDetailContainer);
