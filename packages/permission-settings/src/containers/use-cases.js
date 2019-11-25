import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import Back from '@datawallet/ui/components/back';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import useDeferredValue from '@datawallet/ui/hooks/use-deferred-value';
import {Box, Heading} from 'grommet';
import UseCaseCategory from '../state/use-case-category';
import Activity from '../state/activity';

function ManageDataDetailsContainer({
  match: {
    params: {categoryId, useCaseId},
  },
}) {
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
    return <ManageDataDetailsPlaceholder />;
  }

  if (error) {
    return (
      <Content>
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
    <Content>
      <Back url="/permissions" />
      <RoundedBox
        render={() => (
          <ManageDataDetails
            title={name}
            subtitle={description}
            categoryId={categoryId}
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
                    value: R.path(
                      ['activity', 'txDetails', 'params', 'sender'],
                      u,
                    ),
                  },
                ],
                blockNumber: R.path(
                  ['activity', 'txDetails', 'blockNumber'],
                  u,
                ),
                date: new Date(
                  R.path(['activity', 'date'], u),
                ).toLocaleString(),
                transactionHash: R.path(['activity', 'txDetails', 'hash'], u),
              },
            }))}
            highlightedUseCaseId={useCaseId}
            onToggle={id =>
              toggle(id).then(() =>
                Promise.all([fetch(categoryId), fetchActivity()]),
              )
            }
          />
        )}
      />
    </Content>
  );
}
export default withRouter(ManageDataDetailsContainer);
