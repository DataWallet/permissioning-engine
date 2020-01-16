import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import Back from '@datawallet/ui/components/back';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import useDeferredValue from '@datawallet/ui/hooks/use-deferred-value';
import {Box, Heading} from 'grommet';
import DataPointGroups from '../state/data-point-groups';

function DataPointGroupsContainer({
  match: {
    params: {saleOrShare},
  },
  location: {hash},
}) {
  const {
    requestingDataPointGroups,
    dataPointGroupsByBuyer,
    dataPointGroupsByShare,
    fetch: fetchDataPointGroups,
    error,
    toggle,
  } = DataPointGroups.useContainer();

  const [shouldDisplay, setShouldDisplay] = useState(
    !requestingDataPointGroups,
  );
  const hasAnimated = useDeferredValue(false, true, 1000);

  useEffect(() => {
    fetchDataPointGroups();
  }, [saleOrShare, fetchDataPointGroups]);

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

  let dataPointGroups = dataPointGroupsByBuyer;
  let name = 'Sale of Data';
  let description =
    'We sometimes sell anonymized and personal data to certain trusted organizations and partners. You can opt-out of this at any time.';

  const isShare = saleOrShare === 'share';

  if (isShare) {
    dataPointGroups = dataPointGroupsByShare;
    name = 'Service providers';
    description =
      'We share your data with our service providers and partners to improve our service to you. You can opt-out of this at any time.';
  }

  return (
    <Content>
      <Back url={hash ? hash.split('=')[1] : '/permissions'} />
      <RoundedBox
        render={() => (
          <ManageDataDetails
            title={name}
            subtitle={description}
            onToggle={dpg => toggle(dpg).then(() => fetchDataPointGroups())}
            items={Object.entries(dataPointGroups).map(
              ([categoryName, categoryDataPointGroups]) => ({
                dataPointGroups: categoryDataPointGroups,
                isToggleable: !isShare,
                name: categoryName,
                publicId: categoryName,
                shortDescription: 'bla',
              }),
            )}
          />
        )}
      />
    </Content>
  );
}
export default withRouter(DataPointGroupsContainer);
