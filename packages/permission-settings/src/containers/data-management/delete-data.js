import React, {useEffect} from 'react';
import {withRouter} from 'react-router';
import RequestData from '@datawallet/ui/screens/data-management/request-data';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';
import Notification from '../../state/notifications';

function DeleteDataContainer() {
  const {
    requestingDataPointGroups,
    dataPointGroups,
    onDataPointChange,
    onDeleteSelected,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const {publicData} = Company.useContainer();
  const {notify} = Notification.useContainer();
  useEffect(() => {
    fetchDataPointGroups();
  }, [fetchDataPointGroups]);

  return (
    <>
      <Back url="/data" />
      <RequestData
        fetching={requestingDataPointGroups}
        companyName={publicData.name}
        dataPointGroups={dataPointGroups}
        onDataPointChange={onDataPointChange}
        requestType="Delete"
        onSubmit={ids => {
          onDeleteSelected(ids).then(() =>
            notify({
              message: 'Delete request submitted!',
              type: 'SUCCESS',
            }),
          );
        }}
      />
    </>
  );
}

export default withRouter(DeleteDataContainer);
