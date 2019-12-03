import React, {useState, useContext} from 'react';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Button, Text, ThemeContext, ResponsiveContext} from 'grommet';
// import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import FormattedText from '../../components/formatted-text';
// import TxDetailsModal from '../../modals/permissioning-app/tx-details-modal';
import {BlockchainIcon} from '../../components/permissioning-app/block-chain-icon';

const PlainLink = styled(Link)`
  text-decoration: none;
`;

const ActivityRecord = ({
  // date,
  useCase,
  dataPointGroups,
  status,
  href,
  // txDetailsParams,
  isLast,
}) => {
  const {global: globalTheme} = useContext(ThemeContext);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );

  return (
    <ResponsiveContext.Consumer>
      {size => (
        <Box
          pad={{horizontal: 'large', vertical: 'large'}}
          border={isLast ? undefined : {side: 'bottom', color: 'light-2'}}
        >
          <Box direction="row" align="center" gap="medium">
            <Box direction={size === 'small' ? 'column' : 'row'} gap="small">
              <FormattedText
                id="activity-record.status"
                defaultMessage={status}
                margin={{right: 'small'}}
                weight={500}
                size="large"
              />
              <PlainLink to={href}>
                <Text color="primary" weight={500} size="large">
                  {useCase || dataPointGroups.join(', ')}
                </Text>
              </PlainLink>
            </Box>
            <Box align="end" flex="grow">
              <Button
                reverse
                plain
                onClick={() =>
                  setPermissionModalVisibility(!permissionModalVisible)
                }
                icon={<BlockchainIcon fillColor={globalTheme.colors.primary} />}
              />
            </Box>
          </Box>
          <Text color="dark-2" margin={{top: 'xsmall'}}>
            {/* {date.toLocaleString()} */}
          </Text>
          {/* {permissionModalVisible && (
            <TxDetailsModal
              {...txDetailsParams}
              explorerUrl={`${BLOCKCHAIN_EXPLORER_URL}/transaction/${txDetailsParams.transactionHash}`}
              onDismiss={() => setPermissionModalVisibility(false)}
            />
          )} */}
        </Box>
      )}
    </ResponsiveContext.Consumer>
  );
};

ActivityRecord.defaultProps = {
  dataPointGroups: '',
  useCase: '',
  isLast: false,
};

ActivityRecord.propTypes = {
  // date: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  useCase: PropTypes.string,
  dataPointGroups: PropTypes.arrayOf(PropTypes.string),
  // txDetailsParams: PropTypes.shape(TxDetailsModal.propTypes).isRequired,
  isLast: PropTypes.bool,
};

export default ActivityRecord;
