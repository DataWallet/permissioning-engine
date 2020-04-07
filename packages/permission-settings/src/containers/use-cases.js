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
    params: {categoryId},
  },
  location: {hash},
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

  useEffect(() => {
    fetch(categoryId);
  }, [categoryId, fetch]);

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
      <Back url={hash ? hash.split('=')[1] : '/permissions'} />
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
        render={() => (
          <ManageDataDetails
            title={name}
            subtitle={description}
            categoryId={categoryId}
            items={Object.values(useCases).map(u => ({
              ...u,
              fetching: u.fetching || useCasesInProgress.includes(u.id),
              txDetailsParams: {
                blockChainMessage: R.path(['txDetails', 'msg'], u),
                blockChainMessageParams: [
                  {
                    description: R.path(['name'], u),
                    name: 'useCaseId',
                    value: R.path(['id'], u),
                  },
                  {
                    description: 'Your Blockchain ID',
                    name: 'sender',
                    value: R.path(['txDetails', 'params', 'sender'], u),
                  },
                ],
                blockNumber: R.path(['txDetails', 'blockNumber'], u),
                date: new Date(R.path(['createdAt'], u)).toLocaleString(),
                transactionHash: R.path(['txDetails', 'hash'], u),
              },
            }))}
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
