/* eslint-disable import/no-unresolved */
import React, {useState} from 'react';
import styled from 'styled-components';
import {Box, Button, Collapsible, Text, Markdown} from 'grommet';
import PropTypes from 'prop-types';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import RequiredActive from '../../svg/required-color';
import WarningActive from '../../svg/warning-color';
import Required from '../../svg/required';
import Warning from '../../svg/warning';
import FormattedText from '../formatted-text';
import TxDetailsModal from '../../modals/permissioning-app/tx-details-modal';
import Toggle from '../toggle';
import PopoverMenu from '../popover-menu';
import ConfirmModal from '../../modals/confirm';

const Badge = styled(Button)`
  cursor: unset;
  > span {
    /*
      idk why it needs to be 18px to be perfectly centered
      maybe capital letters?
    */
    line-height: 18px;
  }
`;

const UseCase = ({
  id,
  dataPointsGroup,
  longDescription,
  fetching,
  onToggleChange,
  onEditClick,
  onDeleteClick,
  title,
  defaultSetting,
  txDetailsParams,
  shortDescription,
  requiredMessage,
  warningMessage,
}) => {
  const [showMore, setShowMore] = useState(false);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );
  const [onConfirmCallback, setOnConfirmCallback] = useState(null);
  const isDefaultPermission = !txDetailsParams.transactionHash;

  return (
    <Box>
      <Box direction="row" align="center" flex={{grow: 1}} pad={{top: 'large'}}>
        <Box
          direction="row"
          width="100vw"
          justify="between"
          pad={{horizontal: 'large'}}
        >
          <Box>
            <Box margin={{bottom: 'large'}}>
              <Text weight={500} size="xlarge" margin={{bottom: 'xsmall'}}>
                {title}
              </Text>
              <Box direction="row" gap="small">
                {requiredMessage ? <RequiredActive /> : <Required />}
                {warningMessage ? <WarningActive /> : <Warning />}
              </Box>
            </Box>
            <Box pad={{bottom: 'small'}}>
              <Text color="dark-2">{shortDescription}</Text>
              {longDescription && (
                <Button
                  plain
                  onClick={() => setShowMore(!showMore)}
                  label={
                    <Text color="primary">
                      {showMore ? 'Learn less' : 'Learn more'}
                    </Text>
                  }
                />
              )}
            </Box>
          </Box>
          <Box gap="small" direction="row">
            <Box pad={{top: 'xsmall'}}>
              <Toggle
                checked={defaultSetting}
                onChange={checked =>
                  onToggleChange({
                    checked,
                    useCaseId: id,
                    title,
                    longDescription,
                    shortDescription,
                    requiredMessage,
                    warningMessage,
                    dataPointsGroup,
                  })
                }
                readOnly={requiredMessage}
              />
            </Box>
            <PopoverMenu
              onDeleteClick={() => onDeleteClick({id})}
              onEditClick={() => onEditClick({useCaseId: id})}
            />
          </Box>
        </Box>
      </Box>
      <Box flex={{grow: 1}} pad={{bottom: 'medium', horizontal: 'large'}}>
        <Collapsible open={showMore}>
          <Box pad={{vertical: 'small'}}>
            <Markdown
              components={{
                p: {
                  props: {size: 'medium', color: 'dark-2'},
                },
              }}
            >
              {longDescription}
            </Markdown>
          </Box>
        </Collapsible>
      </Box>
      {(fetching || !isDefaultPermission) && (
        <Box
          direction="row"
          justify="end"
          margin={{right: 'large', bottom: 'medium'}}
        >
          <Button
            reverse
            plain
            onClick={() =>
              setPermissionModalVisibility(!permissionModalVisible)
            }
            label={
              <Box direction="row" justify="end" align="center">
                <FormattedText
                  id="use-case.status"
                  defaultMessage={
                    fetching ? 'Adding to Blockchain…' : 'Added to Blockchain'
                  }
                  color="dark-3"
                  size="small"
                  weight={400}
                />
              </Box>
            }
          />
        </Box>
      )}
      <Box
        direction="row"
        pad={{horizontal: 'medium', vertical: 'medium'}}
        flex={{grow: 1}}
        border={{side: 'top', color: 'light-2'}}
        wrap
        gap="small"
      >
        {dataPointsGroup &&
          dataPointsGroup.map(entry => (
            <Box
              key={entry.id}
              align="center"
              justify="center"
              flex={{shrink: 0}}
              margin={{bottom: 'small'}}
              background="light-2"
              round="medium"
            >
              <Badge
                type="label"
                label={
                  <Text color="dark-2" size="small" weight={400}>
                    {entry.title}
                  </Text>
                }
              />
            </Box>
          ))}
      </Box>
      {permissionModalVisible && (
        <TxDetailsModal
          {...txDetailsParams}
          explorerUrl={`${BLOCKCHAIN_EXPLORER_URL}/transaction/${txDetailsParams.transactionHash}`}
          onDismiss={() => setPermissionModalVisibility(false)}
        />
      )}
      {onConfirmCallback && (
        <ConfirmModal
          onConfirm={onConfirmCallback}
          onDismiss={() => setOnConfirmCallback(null)}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight="500"
              margin={{bottom: 'xsmall'}}
              id="warning"
              defaultMessage="Warning!"
            />
          )}
          renderBody={() => (
            <Box pad={{bottom: 'small'}}>
              <Markdown
                components={{
                  p: {
                    props: {size: 'medium', color: 'dark-2'},
                  },
                }}
              >
                {warningMessage}
              </Markdown>
            </Box>
          )}
          alert
          confirmText="Turn off"
        />
      )}
    </Box>
  );
};

UseCase.defaultProps = {
  longDescription: '',
  fetching: false,
  txDetailsParams: {},
  warningMessage: '',
  requiredMessage: '',
  id: null,
};

UseCase.propTypes = {
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  longDescription: PropTypes.string,
  shortDescription: PropTypes.string.isRequired,
  onToggleChange: PropTypes.func.isRequired,
  defaultSetting: PropTypes.bool.isRequired,
  dataPointsGroup: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
    }),
  ).isRequired,
  fetching: PropTypes.bool,
  txDetailsParams: PropTypes.shape(TxDetailsModal.propTypes),
  requiredMessage: PropTypes.string,
  warningMessage: PropTypes.string,
};

export default UseCase;
