import React, {useState, useContext} from 'react';
import styled from 'styled-components';
import {Box, Button, Collapsible, Text, ThemeContext, Markdown} from 'grommet';
import PropTypes from 'prop-types';
import ContentLoader from 'react-content-loader';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import FormattedText from '../formatted-text';
import TxDetailsModal from '../../modals/permissioning-app/tx-details-modal';
import Toggle from '../toggle';
import {BlockchainIcon, DatawalletIcon} from './block-chain-icon';
import ConfirmModal from '../../modals/confirm';

const PlaceholderBox = styled(Box)`
  > svg {
    height: 100%;
  }
`;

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

export function ItemPlaceholder() {
  const nameLineHeight = 24;
  const shortDescLineHeight = 16;
  const gap = 18;

  const badgeWidth = 110;
  const badgeHeight = 27;
  const badgeGap = 9;

  return (
    <Box pad={{top: 'large'}}>
      <Box direction="row" align="center" flex={{grow: 1}}>
        <PlaceholderBox
          direction="row"
          justify="between"
          width="100vw"
          height={`${nameLineHeight + gap * 2 + shortDescLineHeight * 2}px`}
          pad={{horizontal: 'large'}}
          margin={{bottom: 'xlarge'}}
        >
          <ContentLoader
            height={nameLineHeight + gap * 3.75 + shortDescLineHeight * 4}
            width={496}
            style={{width: '100%'}}
          >
            <rect
              x="0"
              y="0"
              rx="4"
              ry="4"
              width="260"
              height={nameLineHeight}
            />
            <rect
              x="0"
              y={nameLineHeight + gap * 1.5}
              rx="3"
              ry="3"
              width="420"
              height={shortDescLineHeight}
            />
            <rect
              x="0"
              y={shortDescLineHeight + nameLineHeight + gap * 2.25}
              rx="3"
              ry="3"
              width="380"
              height={shortDescLineHeight}
            />
            <rect
              x="0"
              y={shortDescLineHeight * 2 + nameLineHeight + gap * 3}
              rx="3"
              ry="3"
              width="380"
              height={shortDescLineHeight}
            />
            <rect
              x="0"
              y={shortDescLineHeight * 3 + nameLineHeight + gap * 3.75}
              rx="3"
              ry="3"
              width="70"
              height={shortDescLineHeight}
            />
          </ContentLoader>
          <Toggle checked={false} disabled />
        </PlaceholderBox>
      </Box>
      <PlaceholderBox
        direction="row"
        pad={{vertical: '18px', horizontal: 'large'}}
        flex={{grow: 1}}
        height="74px"
        alignContent="start"
      >
        <ContentLoader
          height={badgeHeight}
          width={badgeWidth * 3 + badgeGap * 2}
          style={{height: badgeHeight}}
        >
          <rect
            x="0"
            y="0"
            rx="13"
            ry="13"
            width={badgeWidth}
            height={badgeHeight}
          />
          <rect
            x={badgeWidth + badgeGap}
            y="0"
            rx="13"
            ry="13"
            width={badgeWidth}
            height={badgeHeight}
          />
          <rect
            x={badgeWidth * 2 + badgeGap * 2}
            y="0"
            rx="13"
            ry="13"
            width={badgeWidth}
            height={badgeHeight}
          />
        </ContentLoader>
      </PlaceholderBox>
    </Box>
  );
}

const Item = ({
  dataPointGroups,
  description,
  fetching,
  handleToggleChange,
  highlighted,
  isLast,
  isToggleable,
  name,
  optedIn,
  required,
  shortDescription,
  txDetailsParams,
  warning,
}) => {
  const [showMore, setShowMore] = useState(false);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );
  const [onConfirmCallback, setOnConfirmCallback] = useState(null);
  const isDefaultPermission = !txDetailsParams.transactionHash;
  const {global: globalTheme} = useContext(ThemeContext);

  function onToggle(toggled) {
    if (optedIn && warning) {
      setOnConfirmCallback(() => () => {
        handleToggleChange(toggled);
        setOnConfirmCallback(null);
      });
    } else {
      handleToggleChange(toggled);
    }
  }

  return (
    <Box
      border={
        highlighted
          ? {
              side: 'left',
              color: 'primary',
              size: '2px',
            }
          : null
      }
    >
      <Box
        background="white"
        border={{
          side: 'bottom',
          color: 'light-2',
          style: isLast ? 'hidden' : 'solid',
        }}
        pad={{horizontal: 'large', top: 'large'}}
      >
        <Box direction="row" align="center" flex={{grow: 1}}>
          <Box
            direction="row"
            justify="between"
            width="100vw"
            flex={{grow: 0, shrink: 0}}
          >
            <Box>
              <Text weight={500} size="xlarge" margin={{bottom: 'small'}}>
                {name}
              </Text>
              <Box pad={{bottom: 'medium'}}>
                <Text color="dark-2" truncate={!showMore}>
                  {shortDescription}
                </Text>
                <Box flex={{grow: 1}}>
                  <Collapsible open={showMore}>
                    <Box pad={{vertical: 'small'}}>
                      <Text color="dark-2">{description}</Text>
                    </Box>
                  </Collapsible>
                </Box>
                {description && (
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
            {isToggleable && !required && (
              <Toggle
                disabled={fetching}
                checked={optedIn}
                onChange={onToggle}
              />
            )}
          </Box>
        </Box>
        <Box
          direction="row"
          pad={{bottom: 'medium'}}
          flex={{grow: 1}}
          wrap
          gap="small"
        >
          {(dataPointGroups || []).map(entry => (
            <Box
              key={entry.id}
              align="center"
              justify="center"
              flex={{shrink: 0}}
              background="light-2"
              round="medium"
              margin={{top: 'small'}}
            >
              <Badge
                label={
                  <Text color="dark-2" size="small" weight={400}>
                    {entry.name}
                  </Text>
                }
              />
            </Box>
          ))}
        </Box>
        {(fetching || !isDefaultPermission) && (
          <Box direction="row" justify="end" pad={{bottom: 'medium'}}>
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
              icon={
                fetching ? (
                  <DatawalletIcon
                    loading={fetching}
                    fill={globalTheme.colors.primary}
                  />
                ) : (
                  <BlockchainIcon fillColor={globalTheme.colors.primary} />
                )
              }
            />
          </Box>
        )}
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
                weight={500}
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
                  {warning}
                </Markdown>
              </Box>
            )}
            alert
            confirmText="Turn off"
          />
        )}
      </Box>
    </Box>
  );
};

Item.defaultProps = {
  description: '',
  fetching: false,
  highlighted: false,
  isLast: false,
  isToggleable: true,
  required: '',
  txDetailsParams: {},
  warning: '',
};

Item.propTypes = {
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
      description: PropTypes.string,
    }),
  ).isRequired,
  description: PropTypes.string,
  fetching: PropTypes.bool,
  handleToggleChange: PropTypes.func.isRequired,
  highlighted: PropTypes.bool,
  isLast: PropTypes.bool,
  isToggleable: PropTypes.bool,
  name: PropTypes.string.isRequired,
  optedIn: PropTypes.bool.isRequired,
  required: PropTypes.string,
  shortDescription: PropTypes.string.isRequired,
  txDetailsParams: PropTypes.shape(TxDetailsModal.propTypes),
  warning: PropTypes.string,
};

export default Item;
