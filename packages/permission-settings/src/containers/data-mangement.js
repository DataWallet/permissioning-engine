import React, {useEffect, useState} from 'react';
import DataMangement from '@datawallet/ui/screens/data-mangement';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import FormattedText from '@datawallet/ui/components/formatted-text';
import UseCaseCategories from '../state/use-case-categories';
import DataPointGroups from '../state/data-point-groups';
import DeleteDataModalBody from './delete-data-modal-body';
import Company from '../state/company';

export default () => {
  const {
    categories,
    fetching,
    error,
    fetch: fetchCategories,
  } = UseCaseCategories.useContainer();
  const {
    requestingDataPointGroups,
    dataPointGroups,
    onDataPointChange,
    onDeleteSelected,
    onDownloadSelected,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const [warningModalForIds, setWarningModalForIds] = useState(null);
  const {publicData} = Company.useContainer();

  useEffect(() => {
    fetchCategories();
    fetchDataPointGroups();
  }, [fetchCategories, fetchDataPointGroups]);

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

  return (
    <>
      <DataMangement
        companyName={publicData.name}
        useCaseCategories={categories || []}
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
    </>
  );
};
