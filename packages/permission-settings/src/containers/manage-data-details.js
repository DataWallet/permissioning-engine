import React, {useEffect} from 'react';
import {Link} from 'react-router-dom';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';
import UseCaseCategory from '../state/use-case-category';

function ManageDataDetailsDisplay({categoryId, useCaseId}) {
  const {
    category,
    fetching,
    error,
    fetch,
    toggle,
  } = UseCaseCategory.useContainer();
  useEffect(() => fetch(categoryId), [categoryId]);

  if ((fetching && !category) || !category) {
    return <ManageDataDetailsPlaceholder />;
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

  const {useCases, name, description} = category;
  return (
    <ManageDataDetails
      title={name}
      subtitle={description}
      useCases={Object.values(useCases).map(u => ({
        ...u,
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
    />
  );
}

export default function ManageDataDetailsContainer({
  match: {
    params: {categoryId, useCaseId},
  },
}) {
  return (
    <UseCaseCategory.Provider>
      <ManageDataDetailsDisplay categoryId={categoryId} useCaseId={useCaseId} />
    </UseCaseCategory.Provider>
  );
}
