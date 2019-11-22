import React, {useEffect} from 'react';
import {withRouter} from 'react-router';
import RequestData from '@datawallet/ui/screens/data-management/request-data';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';
import Notification from '../../state/notifications';

function RequestDataContainer() {
  const {
    requestingDataPointGroups,
    dataPointGroups,
    onDataPointChange,
    onDownloadSelected,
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
        requestType="Download"
        onSubmit={ids => {
          onDownloadSelected(ids).then(() =>
            notify({
              message: 'Download request submitted!',
              type: 'SUCCESS',
            }),
          );
        }}
      />
    </>
  );
}

export default withRouter(RequestDataContainer);
