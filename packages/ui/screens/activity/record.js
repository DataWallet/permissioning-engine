import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Button, Text} from 'grommet';
import FormattedText from '../../components/formatted-text';
import PermissionDetailsModal from '../../modals/permissioning-app/permission-details-modal';
import {BlockChainIcon} from '../../components/permissioning-app/block-chain-icon';

const PlainLink = styled(Link)`
  text-decoration: none;
`;

const ActivityRecord = ({
  date,
  useCase,
  dataPointGroup,
  status,
  href,
  permissionDetailsParams,
}) => {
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
          weight="bold"
          size="large"
        />
        <PlainLink to={href}>
          <Text color="primary" weight="bold" size="large">
            {useCase || dataPointGroup}
          </Text>
        </PlainLink>
        <Box align="end" flex="grow">
          <Button
            reverse
            plain
            onClick={() =>
              setPermissionModalVisibility(!permissionModalVisible)
            }
            icon={<BlockChainIcon fill="primary" />}
          />
        </Box>
      </Box>
      <Text color="dark-2" margin={{top: 'xsmall'}}>
        {date}
      </Text>
      {permissionModalVisible && (
        <PermissionDetailsModal
          {...permissionDetailsParams}
          explorerUrl={`${process.env.BLOCKCHAIN_EXPLORER_URL}/transaction/${
            permissionDetailsParams.transactionHash
          }`}
          onDismiss={() => setPermissionModalVisibility(false)}
        />
      )}
    </Box>
  );
};

ActivityRecord.defaultProps = {
  dataPointGroup: '',
  useCase: '',
};

ActivityRecord.propTypes = {
  date: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  useCase: PropTypes.string,
  dataPointGroup: PropTypes.string,
  permissionDetailsParams: PropTypes.shape(PermissionDetailsModal.propTypes)
    .isRequired,
};

export default ActivityRecord;
