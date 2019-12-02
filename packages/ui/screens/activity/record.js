import React, {useState, useContext} from 'react';
import {formatDistanceToNow} from 'date-fns';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Button, Text, ThemeContext, ResponsiveContext} from 'grommet';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import FormattedText from '../../components/formatted-text';
import TxDetailsModal from '../../modals/permissioning-app/tx-details-modal';
import {BlockchainIcon} from '../../components/permissioning-app/block-chain-icon';

const PlainLink = styled(Link)`
  text-decoration: none;
`;

const ActivityRecord = ({
  message,
  icon,
  date,
  useCase,
  dataPointGroups,
  href,
  txDetailsParams,
}) => {
  const {global: globalTheme} = useContext(ThemeContext);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );

  return (
    <ResponsiveContext.Consumer>
      {size => (
        <Box>
          <Box
            direction={size === 'small' ? 'column' : 'row'}
            gap="small"
            align="center"
          >
            <Box width="40px" height="40px" margin={{right: 'small'}}>
              {icon}
            </Box>
            <FormattedText
              id="activity-record.status"
              defaultMessage={message}
              color={globalTheme.colors.primary}
              weight={500}
              size="large"
            />
            <Box align="end" flex="grow" pad={{top: 'xsmall'}}>
              <Button
                reverse
                plain
                onClick={() =>
                  setPermissionModalVisibility(!permissionModalVisible)
                }
                icon={<BlockchainIcon fillColor={globalTheme.colors.primary} />}
              />
            </Box>
            <Text color="dark-2" margin={{top: 'xsmall'}}>
              {formatDistanceToNow(date)} ago
            </Text>
          </Box>
          <Box pad={{vertical: 'large'}}>
            <PlainLink to={href}>
              <Text color="dark-1" weight={500} size="large">
                {useCase || dataPointGroups.join(', ')}
              </Text>
            </PlainLink>
          </Box>
          {permissionModalVisible && (
            <TxDetailsModal
              {...txDetailsParams}
              explorerUrl={`${BLOCKCHAIN_EXPLORER_URL}/transaction/${txDetailsParams.transactionHash}`}
              onDismiss={() => setPermissionModalVisibility(false)}
            />
          )}
        </Box>
      )}
    </ResponsiveContext.Consumer>
  );
};

ActivityRecord.defaultProps = {
  dataPointGroups: '',
  useCase: '',
  icon: null,
};

ActivityRecord.propTypes = {
  date: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  icon: PropTypes.node,
  href: PropTypes.string.isRequired,
  useCase: PropTypes.string,
  dataPointGroups: PropTypes.arrayOf(PropTypes.string),
  txDetailsParams: PropTypes.shape(TxDetailsModal.propTypes).isRequired,
};

export default ActivityRecord;
