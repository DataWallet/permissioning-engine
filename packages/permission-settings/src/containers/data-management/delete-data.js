import React, {useEffect, useCallback, useState} from 'react';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import RequestData from '@datawallet/ui/screens/data-management/request-data';
import FormattedText from '@datawallet/ui/components/formatted-text';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';
import Notification from '../../state/notifications';
import Requests from '../../state/requests';
import DeleteDataModalBody from '../delete-data-modal-body';

function DeleteDataContainer() {
  const {
    fetching,
    dataPointGroups,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const {createRequest} = Requests.useContainer();
  const {publicData} = Company.useContainer();
  const {notify} = Notification.useContainer();
  const [selectedIds, setSelectedIds] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchDataPointGroups();
  }, [fetchDataPointGroups]);

  const onDeleteSelected = useCallback(
    () =>
      createRequest({action: ACTIONS.DELETE, dataPointGroupIds: selectedIds}),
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
        requestType="Delete"
        onSubmit={() => {
          setShowModal(true);
        }}
      />

      {showModal && (
        <ConfirmModal
          onDismiss={() => setShowModal(false)}
          onConfirm={() => {
            onDeleteSelected().then(() => {
              setSelectedIds([]);
              notify({
                message: 'Delete request submitted!',
                type: 'SUCCESS',
              });
            });
            setShowModal(false);
          }}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight="500"
              margin={{bottom: 'xsmall'}}
              id="warning"
              defaultMessage="Warning!"
            />
          )}
          renderBody={() => (
            <DeleteDataModalBody
              dataPointGroups={selectedIds.map(id =>
                dataPointGroups.find(x => x.id === id),
              )}
            />
          )}
          confirmText="Delete"
          alert
        />
      )}
    </>
  );
}

export default withRouter(DeleteDataContainer);
