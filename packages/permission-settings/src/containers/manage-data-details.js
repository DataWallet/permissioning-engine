import React, {useEffect, useState} from 'react';
import * as R from 'ramda';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import useDeferredValue from '@datawallet/ui/hooks/use-deferred-value';
import {Button, Box, Heading} from 'grommet';
import UseCaseCategory from '../state/use-case-category';
import Activity from '../state/activity';

function ManageDataDetailsDisplay({categoryId, useCaseId, onBackButtonClick}) {
  const {
    category,
    useCasesInProgress,
    error,
    fetch,
    toggle,
  } = UseCaseCategory.useContainer();
  const {fetch: fetchActivity} = Activity.useContainer();
  const [shouldDisplay, setShouldDisplay] = useState(
    category && category.id === categoryId,
  );
  const hasAnimated = useDeferredValue(false, true, 1000);

  useEffect(() => fetch(categoryId), [categoryId, fetch]);
  useEffect(() => {
    if (!shouldDisplay && hasAnimated) {
      setShouldDisplay(true);
    }
  }, [shouldDisplay, hasAnimated]);

  if (!shouldDisplay) {
    return (
      <ManageDataDetailsPlaceholder onBackButtonClick={onBackButtonClick} />
    );
  }

  if (error) {
    return (
      <Content>
        <Button plain onClick={onBackButtonClick}>
          Go back
        </Button>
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

  const {useCases, name, description} = category || {
    useCases: [],
    description: 'placeholder',
    name: 'placeholder',
  };
  return (
    <ManageDataDetails
      title={name}
      subtitle={description}
      useCases={Object.values(useCases).map(u => ({
        ...u,
        fetching: u.fetching || useCasesInProgress.includes(u.id),
        txDetailsParams: {
          blockChainMessage: R.path(['activity', 'msg'], u),
          blockChainMessageParams: [
            {
              description: R.path(['activity', 'payload', 'useCase'], u),
              name: 'useCaseId',
              value: R.path(['activity', 'payload', 'useCaseId'], u),
            },
            {
              description: 'Your Blockchain ID',
              name: 'sender',
              value: R.path(['activity', 'txDetails', 'params', 'sender'], u),
            },
          ],
          blockNumber: R.path(['activity', 'txDetails', 'blockNumber'], u),
          date: new Date(R.path(['activity', 'date'], u)).toLocaleString(),
          transactionHash: R.path(['activity', 'txDetails', 'hash'], u),
        },
      }))}
      highlightedUseCaseId={useCaseId}
      onToggle={id =>
        toggle(id).then(() => Promise.all([fetch(categoryId), fetchActivity()]))
      }
      onBackButtonClick={onBackButtonClick}
    />
  );
}

export default function ManageDataDetailsContainer({
  history,
  match: {
    params: {categoryId, useCaseId},
  },
}) {
  return (
    <ManageDataDetailsDisplay
      categoryId={categoryId}
      useCaseId={useCaseId}
      onBackButtonClick={() => history.goBack()}
    />
  );
}
