import React, {useEffect, useState} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import DataMangement from '@datawallet/ui/screens/data-management';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import FormattedText from '@datawallet/ui/components/formatted-text';
import {STATUSES} from '@datawallet/constants/cosmos';
import DeleteDataModalBody from '../delete-data-modal-body';
import Explore from './explore';
import ExploreDetailContainer from './explore-detail';
import RequestDataContainer from './request-data';
import DeleteDataContainer from './delete-data';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';
import User from '../../state/user';
import Requests from '../../state/requests';

//   TODO: move it to common
let exitLink;
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/with-account`;
}
function DataManagementContainer() {
  const {
    requestingDataPointGroups,
    dataPointGroups,
    onDataPointChange,
    onDeleteSelected,
    onDownloadSelected,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const [warningModalForIds, setWarningModalForIds] = useState(null);
  const {requests} = Requests.useContainer();
  const {publicData} = Company.useContainer();
  const {emails} = User.useContainer();

  const pendingRequests = (requests || []).filter(
    ({status}) => status === STATUSES.PENDING,
  );
  useEffect(() => {
    fetchDataPointGroups();
  }, [fetchDataPointGroups]);

  return (
    <>
      <Route
        exact
        path="/data"
        render={() => (
          <Layout
            email={emails[0]}
            pendingRequests={pendingRequests.length}
            onCloseApp={() => {
              window.location.href = exitLink;
            }}
          >
            <DataMangement
              companyName={publicData.name}
              dataPointGroups={dataPointGroups || []}
              onDataPointChange={onDataPointChange}
              onDeleteSelected={setWarningModalForIds}
              onDownloadSelected={ids => onDownloadSelected(ids)}
              requestingDataPointGroups={requestingDataPointGroups}
            />
            {warningModalForIds && (
              <ConfirmModal
                onDismiss={() => setWarningModalForIds(null)}
                onConfirm={() => {
                  onDeleteSelected(warningModalForIds);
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
                  />
                )}
                confirmText="Delete"
                alert
              />
            )}
          </Layout>
        )}
      />

      <Route path="/data/explore" render={Explore} exact />
      <Route
        path="/data/explore/:dataPointGroupId"
        render={ExploreDetailContainer}
        exact
      />
      <Route path="/data/download" render={RequestDataContainer} exact />
      <Route path="/data/delete" render={DeleteDataContainer} exact />
    </>
  );
}

export default withRouter(DataManagementContainer);
