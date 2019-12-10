import React, {useState, useContext} from 'react';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {
  Anchor,
  Box,
  Button as GrommetButton,
  Text,
  ThemeContext,
} from 'grommet';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import TxDetailsModal from '../../modals/permissioning-app/tx-details-modal';
import {BlockchainIcon} from '../../components/permissioning-app/block-chain-icon';
import DownloadSvg from '../../svg/download.svg';

const PlainLink = styled(Link)`
  text-decoration: none;
`;
const HoverText = styled(Text)`
  transition: 0.2s all;
  &:hover {
    color: ${props => props.theme.global.colors['dark-1']};
    transition: 0.2s all;
  }
`;

const ActivityRecord = ({
  message,
  icon,
  description,
  requestedTs,
  doneTs,
  dataPointGroups,
  txDetailsParams,
  isLast,
  downloadUrl,
}) => {
  const {global: globalTheme} = useContext(ThemeContext);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );

  return (
    <Box
      border={{
        side: 'bottom',
        color: 'light-6',
        style: isLast ? 'hidden' : 'solid',
      }}
      pad={{vertical: 'large'}}
    >
      {downloadUrl && (
        <Box pad={{horizontal: 'large'}} direction="column" gap="small">
          <Box direction="row">
            <Box width="25px" height="25px" margin={{right: 'small'}}>
              {icon}
            </Box>
            <FormattedText
              id="activity-record.status"
              defaultMessage={message}
              weight={500}
              size="large"
            />
          </Box>
          <Box pad={{horizontal: 'large'}}>
            <Text color="dark-2">{new Date(doneTs).toLocaleDateString()}</Text>
          </Box>
          <Box pad={{horizontal: 'large'}} width="280px">
            <Button
              icon={<DownloadSvg color={globalTheme.colors['light-1']} />}
              primary
              label={
                <Anchor href={downloadUrl} target="_blank">
                  <FormattedText
                    id="activity-record.download"
                    defaultMessage="Download your data file"
                    color="light-1"
                  />
                </Anchor>
              }
            />
          </Box>
          <Box pad={{horizontal: 'large'}} gap="small" direction="row">
            <Text color="dark-2" margin={{top: 'xsmall'}}>
              This file was requested on
            </Text>
            <Text color="dark-2" margin={{top: 'xsmall'}}>
              {new Date(requestedTs).toLocaleDateString()}
            </Text>
          </Box>
        </Box>
      )}
      {!downloadUrl && (
        <Box pad={{horizontal: 'large'}} direction="row">
          <Box width="25px" height="25px" margin={{right: 'small'}}>
            {icon}
          </Box>
          <Box gap="small">
            <FormattedText
              id="activity-record.status"
              defaultMessage={message}
              weight={500}
              size="large"
            />
            {doneTs && (
              <Box pad={{horizontal: 'large'}}>
                <Text color="dark-2">
                  {new Date(doneTs).toLocaleDateString()}
                </Text>
              </Box>
            )}
            <Box>
              <Text color="dark-2">{description}</Text>
            </Box>
          </Box>
          <Box align="end" flex="grow" pad={{top: 'xsmall'}}>
            <GrommetButton
              reverse
              plain
              onClick={() =>
                setPermissionModalVisibility(!permissionModalVisible)
              }
              icon={<BlockchainIcon fillColor={globalTheme.colors.primary} />}
            />
          </Box>
        </Box>
      )}
      {!downloadUrl && dataPointGroups && dataPointGroups.length > 0 && (
        <Box
          pad={{horizontal: 'xlarge', top: 'small'}}
          direction="row"
          gap="medium"
        >
          {dataPointGroups.map(dpg => (
            <PlainLink
              to={{
                pathname: `/data/explore/${dpg.id}`,
                hash: '#backTo=/home',
              }}
            >
              <HoverText color="dark-2" weight={500} size="large">
                {dpg.name}
              </HoverText>
            </PlainLink>
          ))}
        </Box>
      )}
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
  dataPointGroups: [],
  downloadUrl: '',
  icon: null,
  message: '',
  description: '',
  isLast: true,
  doneTs: null,
};

ActivityRecord.propTypes = {
  doneTs: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
  requestedTs: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.instanceOf(Date),
  ]).isRequired,
  message: PropTypes.string,
  description: PropTypes.string,
  icon: PropTypes.node,
  dataPointGroups: PropTypes.arrayOf(PropTypes.object),
  txDetailsParams: PropTypes.shape(TxDetailsModal.propTypes).isRequired,
  isLast: PropTypes.bool,
  downloadUrl: PropTypes.string,
};

export default ActivityRecord;
