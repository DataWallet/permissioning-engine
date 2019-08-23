import React, {useState, useContext} from 'react';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Button, Text, ThemeContext} from 'grommet';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import FormattedText from '../../components/formatted-text';
import TxDetailsModal from '../../modals/permissioning-app/tx-details-modal';
import {BlockchainIcon} from '../../components/permissioning-app/block-chain-icon';

const PlainLink = styled(Link)`
  text-decoration: none;
`;

const ActivityRecord = ({
  date,
  useCase,
  dataPointGroups,
  status,
  href,
  txDetailsParams,
}) => {
  const {global: globalTheme} = useContext(ThemeContext);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );

  return (
    <Box
      pad={{horizontal: 'large', vertical: 'large'}}
      border={{side: 'bottom', color: 'light-2'}}
    >
      <Box direction="row">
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
        <Box align="end" flex="grow">
          <Button
            reverse
            plain
            onClick={() =>
              setPermissionModalVisibility(!permissionModalVisible)
            }
            icon={<BlockchainIcon fill={globalTheme.colors.primary} />}
          />
        </Box>
      </Box>
      <Text color="dark-2" margin={{top: 'xsmall'}}>
        {date}
      </Text>
      {permissionModalVisible && (
        <TxDetailsModal
          {...txDetailsParams}
          explorerUrl={`${BLOCKCHAIN_EXPLORER_URL}/transaction/${txDetailsParams.transactionHash}`}
          onDismiss={() => setPermissionModalVisibility(false)}
        />
      )}
    </Box>
  );
};

ActivityRecord.defaultProps = {
  dataPointGroups: '',
  useCase: '',
};

ActivityRecord.propTypes = {
  date: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  useCase: PropTypes.string,
  dataPointGroups: PropTypes.arrayOf(PropTypes.string),
  txDetailsParams: PropTypes.shape(TxDetailsModal.propTypes).isRequired,
};

export default ActivityRecord;
