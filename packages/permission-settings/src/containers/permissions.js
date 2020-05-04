import React, {useEffect, useState} from 'react';
import * as R from 'ramda';
import ManageData from '@datawallet/ui/screens/manage-data';
import Content from '@datawallet/ui/components/permissioning-app/content';
// import DataRow from '@datawallet/ui/components/permissioning-app/data-row';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import FormattedText from '@datawallet/ui/components/formatted-text';
import UseCaseCategories from '../state/use-case-categories';
import DataPointGroups from '../state/data-point-groups';
import BusinessCategories from '../state/business-categories';
import Requests from '../state/requests';
import DeleteDataModalBody from './delete-data-modal-body';
import Company from '../state/company';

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
    // businessCategories,
    fetch: fetchBusinessCategories,
  } = BusinessCategories.useContainer();

  useEffect(() => {
    fetchCategories();
    fetchRequests();
    fetchDataPointGroups();
    fetchBusinessCategories();
  }, [
    fetchCategories,
    fetchRequests,
    fetchDataPointGroups,
    fetchBusinessCategories,
  ]);

  const [warningModalForIds, setWarningModalForIds] = useState(null);

  const {publicData} = Company.useContainer();

  if (fetching && !categories) {
    return (
      <Content>
        <Link to="/permissions">Go back</Link>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Loading...</Heading>
        </Box>
      </Content>
    );
  }

  if (error) {
    return (
      <Content>
        <Link to="/permissions">Go back</Link>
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

  const additionalItems = [];

  // if (businessCategories.share.length > 0) {
  //   additionalItems.push(
  //     <DataRow
  //       key="shares"
  //       name="Service providers"
  //       description="We share your data with our service providers and partners to improve our service to you. You can opt-out of this at any time."
  //       id="shares"
  //       linkURL="/business-categories/share"
  //       isLast={false}
  //     />,
  //   );
  // }

  // if (businessCategories.sale.length > 0) {
  //   additionalItems.push(
  //     <DataRow
  //       key="buyers"
  //       name="Sale of data"
  //       description="We sometimes sell anonymized and personal data to certain trusted organizations and partners. You can opt-out of this at any time."
  //       id="buyers"
  //       linkURL="/business-categories/sale"
  //       isLast={false}
  //     />,
  //   );
  // }

  return (
    <>
      <ManageData
        companyName={publicData.name}
        useCaseCategories={categories || []}
        dataPointGroups={dataPointGroups || []}
        onDataPointChange={onDataPointChange}
        onDeleteSelected={setWarningModalForIds}
        onDownloadSelected={ids => onDownloadSelected(ids).then(fetchRequests)}
        requests={requestsToProps(requests)}
        requestingDataPointGroups={requestingDataPointGroups}
        additionalItems={additionalItems}
      />
      {warningModalForIds && (
        <ConfirmModal
          onDismiss={() => setWarningModalForIds(null)}
          onConfirm={() => {
            onDeleteSelected(warningModalForIds).then(fetchRequests);
            setWarningModalForIds(null);
          }}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight={500}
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
    </>
  );
}

export default function ManageDataContainer() {
  return <ManageDataDisplay />;
}
