import React, {useEffect, useState, useCallback} from 'react';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import RequestData from '@datawallet/ui/screens/data-management/request-data';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';
import Notification from '../../state/notifications';
import Requests from '../../state/requests';

function RequestDataContainer() {
  const {
    fetching,
    dataPointGroups,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const {createRequest} = Requests.useContainer();
  const {publicData} = Company.useContainer();
  const {notify} = Notification.useContainer();
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    fetchDataPointGroups();
  }, [fetchDataPointGroups]);

  const onDoNotSellSelected = useCallback(
    () =>
      createRequest({
        action: ACTIONS.DO_NOT_SELL,
        dataPointGroupIds: selectedIds,
      }),
    [selectedIds, createRequest],
  );

  const onDataPointChange = changedId => {
    setSelectedIds(
      R.pipe(
        R.ifElse(
          R.includes(changedId),
          R.reject(R.equals(changedId)),
          R.append(changedId),
        ),
      ),
    );
  };

  return (
    <>
      <Back url="/data" />
      <RequestData
        fetching={fetching}
        companyName={publicData.name}
        dataPointGroups={R.map(dpg => ({
          ...dpg,
          selected: selectedIds.includes(dpg.id),
        }))(dataPointGroups)}
        onDataPointChange={onDataPointChange}
        requestType={ACTIONS.DO_NOT_SELL}
        onSubmit={() => {
          onDoNotSellSelected().then(() => {
            setSelectedIds([]);
            notify({
              message: 'Do not sell request submitted!',
              type: 'SUCCESS',
            });
          });
        }}
      />
    </>
  );
}

export default withRouter(RequestDataContainer);
