import React, {useEffect, useState} from 'react';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import usePrevious from '@datawallet/ui/hooks/use-previous';
import {Button, Box, Heading} from 'grommet';
import UseCaseCategory from '../state/use-case-category';

function ManageDataDetailsDisplay({categoryId, useCaseId, onBackButtonClick}) {
  const {
    category,
    fetching,
    useCasesInProgress,
    error,
    fetch,
    toggle,
  } = UseCaseCategory.useContainer();
  const wasFetching = usePrevious(fetching);
  const [shouldDisplay, setShouldDisplay] = useState(
    category && category.id === categoryId,
  );

  useEffect(() => fetch(categoryId), [categoryId, fetch]);
  useEffect(() => {
    if (fetching && category && category.id === categoryId) {
      setShouldDisplay(true);
      return undefined;
    }
    const timeout = setTimeout(() => {
      setShouldDisplay(wasFetching && !fetching);
    }, 1000);
    return () => clearTimeout(timeout);
  }, [category, categoryId, fetching, wasFetching]);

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
          blockChainMessage: u.activity.msg,
          blockChainMessageParams: [
            {
              description: u.activity.useCase,
              name: 'useCaseId',
              value: u.activity.useCaseId,
            },
            {
              description: 'Your Blockchain ID',
              name: 'sender',
              value: u.activity.sender,
            },
          ],
          blockNumber: u.activity.blockNumber,
          date: u.activity.date,
          transactionHash: u.activity.txHash,
        },
      }))}
      highlightedUseCaseId={useCaseId}
      onToggle={id => toggle(id).then(() => fetch(categoryId))}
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
