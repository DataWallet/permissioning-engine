import React, {useState, useContext} from 'react';
import {formatDistanceToNow} from 'date-fns';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Anchor, Box, Button, Text, ThemeContext} from 'grommet';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import FormattedText from '../../components/formatted-text';
import TxDetailsModal from '../../modals/permissioning-app/tx-details-modal';
import {BlockchainIcon} from '../../components/permissioning-app/block-chain-icon';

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
const StyledText = styled(FormattedText)`
  text-decoration: underline;
`;
const StyledAnchor = styled(Anchor)`
  text-decoration: none;
  width: 100%;
  color: inherit;
  &:hover {
    color: inherit;
  }
  cursor: ${props =>
    props.downloadUrl || props.useCaseCategoryId ? 'pointer' : 'default'};
`;

const ActivityRecord = ({
  message,
  icon,
  date,
  useCaseCategoryId,
  dataPointGroups,
  txDetailsParams,
  isLast,
  downloadUrl,
}) => {
  const {global: globalTheme} = useContext(ThemeContext);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );

  let anchorHref = '#';
  if (downloadUrl) {
    anchorHref = downloadUrl;
  }
  if (useCaseCategoryId) {
    anchorHref = `/permissions/${useCaseCategoryId}#backTo=/home`;
  }
  return (
    <Box
      border={{
        side: 'bottom',
        color: 'light-6',
        style: isLast ? 'hidden' : 'solid',
      }}
      pad={{vertical: 'large'}}
    >
      <StyledAnchor
        href={anchorHref}
        target={downloadUrl ? '_blank' : '_self'}
        downloadUrl={downloadUrl}
        useCaseCategoryId={useCaseCategoryId}
      >
        <Box pad={{horizontal: 'large'}} width="100%" direction="row">
          <Box width="25px" height="25px" margin={{right: 'small'}}>
            {icon}
          </Box>
          {downloadUrl || useCaseCategoryId ? (
            <StyledText
              id="activity-record.status"
              defaultMessage={message}
              weight={500}
              size="large"
            />
          ) : (
            <FormattedText
              id="activity-record.status"
              defaultMessage={message}
              weight={500}
              size="large"
            />
          )}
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
      </StyledAnchor>
      {dataPointGroups && dataPointGroups.length > 0 && (
        <Box pad={{horizontal: 'xlarge'}} direction="row" gap="medium">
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
  useCaseCategoryId: '',
  downloadUrl: '',
  icon: null,
  message: '',
  isLast: true,
};

ActivityRecord.propTypes = {
  date: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)])
    .isRequired,
  message: PropTypes.string,
  icon: PropTypes.node,
  useCaseCategoryId: PropTypes.string,
  dataPointGroups: PropTypes.arrayOf(PropTypes.object),
  txDetailsParams: PropTypes.shape(TxDetailsModal.propTypes).isRequired,
  isLast: PropTypes.bool,
  downloadUrl: PropTypes.string,
};

export default ActivityRecord;
