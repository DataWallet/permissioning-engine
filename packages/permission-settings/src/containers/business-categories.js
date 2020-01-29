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
import BusinessCategories from '../state/business-categories';

function BusinessCategoriesContainer({
  match: {
    params: {saleOrShare},
  },
  location: {hash},
}) {
  const {
    businessCategories,
    businessCategoriesInProgress,
    error,
    fetch: fetchBusinessCategories,
    fetching,
    toggle,
  } = BusinessCategories.useContainer();

  const [shouldDisplay, setShouldDisplay] = useState(!fetching);
  const hasAnimated = useDeferredValue(false, true, 1000);

  useEffect(() => {
    fetchBusinessCategories();
  }, [saleOrShare, fetchBusinessCategories]);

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

  let categories = businessCategories.sale;
  let title = 'Sale of Data';
  let subtitle =
    'We sometimes sell anonymized and personal data to certain trusted organizations and partners. You can opt-out of this at any time.';

  const isShare = saleOrShare === 'share';

  if (isShare) {
    categories = businessCategories.share;
    title = 'Service providers';
    subtitle =
      'We share your data with our service providers and partners to improve our service to you. You can opt-out of this at any time.';
  }

  return (
    <Content>
      <Back url={hash ? hash.split('=')[1] : '/permissions'} />
      <RoundedBox
        render={() => (
          <ManageDataDetails
            title={title}
            subtitle={subtitle}
            onToggle={dpg => toggle(dpg).then(() => fetchBusinessCategories())}
            items={Object.values(categories).map(
              ({
                name,
                publicId,
                id,
                description,
                dataPointGroups,
                isOptedIn,
                txDetails,
                createdAt,
              }) => ({
                dataPointGroups,
                isToggleable: !isShare,
                name,
                publicId,
                id,
                shortDescription: description,
                optedIn: isOptedIn,
                fetching: businessCategoriesInProgress.includes(id),
                txDetailsParams: {
                  blockChainMessage: R.path(['msg'], txDetails),
                  blockChainMessageParams: [
                    {
                      description: name,
                      name: 'businessCategoryId',
                      value: id,
                    },
                    {
                      description: 'Your Blockchain ID',
                      name: 'sender',
                      value: R.path(['params', 'sender'], txDetails),
                    },
                  ],
                  blockNumber: R.path(['blockNumber'], txDetails),
                  date: new Date(createdAt).toLocaleString(),
                  transactionHash: R.path(['hash'], txDetails),
                },
              }),
            )}
          />
        )}
      />
    </Content>
  );
}
export default withRouter(BusinessCategoriesContainer);
