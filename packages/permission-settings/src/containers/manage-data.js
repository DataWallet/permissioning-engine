import React, {useEffect, useState} from 'react';
import * as R from 'ramda';
import ManageData from '@datawallet/ui/screens/manage-data';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import FormattedText from '@datawallet/ui/components/formatted-text';
import UseCaseCategories from '../state/use-case-categories';
import DataPointGroups from '../state/data-point-groups';
import Requests from '../state/requests';
import LocalSettings from '../state/local-settings';
import DeleteDataModalBody from './delete-data-modal-body';

const requestsToProps = R.ifElse(
  R.isNil,
  R.always([]),
  R.map(r => ({
    heading: 'Preparing your data download',
    requestedAt: r.DateTime,
    status: r.Action,
    title: 'Your data download progress',
  })),
);

function ManageDataDisplay() {
  const {
    categories,
    fetching,
    error,
    fetch: fetchCategories,
  } = UseCaseCategories.useContainer();
  const {requests, fetch: fetchRequests} = Requests.useContainer();
  const {
    requestingDataPointGroups,
    dataPointGroups,
    onDataPointChange,
    onDeleteSelected,
    onDownloadSelected,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const {
    ignoreDeleteWarning,
    updateLocalSettings,
  } = LocalSettings.useContainer();
  const [tempIgnoreDeleteWarning, setTempIgnoreDeleteWarning] = useState(false);
  const [warningModalForIds, setWarningModalForIds] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchRequests();
    fetchDataPointGroups();
  }, []);

  if (fetching && !categories) {
    return (
      <Content>
        <Link to="/data">Go back</Link>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Loading...</Heading>
        </Box>
      </Content>
    );
  }

  if (error) {
    return (
      <Content>
        <Link to="/data">Go back</Link>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Uh oh.</Heading>
          {process.env.NODE_ENV && (
            <pre>
              {error.message}
              {error.stack}
            </pre>
          )}
        </Box>
      </Content>
    );
  }

  return (
    <>
      <ManageData
        useCaseCategories={categories || []}
        dataPointGroups={dataPointGroups || []}
        onDataPointChange={onDataPointChange}
        onDeleteSelected={ids => {
          if (ignoreDeleteWarning) {
            onDeleteSelected(ids).then(fetchRequests);
          } else {
            setWarningModalForIds(ids);
          }
        }}
        onDownloadSelected={ids => onDownloadSelected(ids).then(fetchRequests)}
        requests={requestsToProps(requests)}
        requestingDataPointGroups={requestingDataPointGroups}
      />
      {warningModalForIds && (
        <ConfirmModal
          onDismiss={() => setWarningModalForIds(null)}
          onConfirm={() => {
            onDeleteSelected(warningModalForIds).then(fetchRequests);
            if (tempIgnoreDeleteWarning) {
              updateLocalSettings('ignoreDeleteWarning', true);
            }
            setWarningModalForIds(null);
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
              dataPointGroups={warningModalForIds.map(id =>
                dataPointGroups.find(x => x.id === id),
              )}
              doNotShow={tempIgnoreDeleteWarning}
              onDoNotShowChange={setTempIgnoreDeleteWarning}
            />
          )}
          confirmText="Delete"
          alert
        />
      )}
    </>
  );
}

export default function ManageDataContainer() {
  return <ManageDataDisplay />;
}
