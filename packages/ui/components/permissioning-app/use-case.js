import React, {useState} from 'react';
import styled from 'styled-components';
import {Box, Button, Collapsible, Text} from 'grommet';
import PropTypes from 'prop-types';
import ContentLoader from 'react-content-loader';
import FormattedText from '../formatted-text';
import PermissionDetailsModal from '../../modals/permissioning-app/permission-details-modal';
import Toggle from '../toggle';
import {BlockChainIcon, DatawalletIcon} from './block-chain-icon';

const PlaceholderBox = styled(Box)`
  > svg {
    height: 100%;
  }
`;

export function UseCasePlaceholder() {
  const nameLineHeight = 20;
  const shortDescLineHeight = 14;
  const gap = 16;

  const badgeWidth = 55;
  const badgeHeight = 27;
  const badgeGap = 4.5;

  return (
    <Box pad={{vertical: 'medium'}}>
      <Box direction="row" align="center" flex={{grow: 1}}>
        <PlaceholderBox
          direction="row"
          justify="between"
          width="100vw"
          height={`${nameLineHeight + gap * 2 + shortDescLineHeight * 2}px`}
          pad={{horizontal: 'large'}}
          margin={{bottom: 'large'}}
        >
          <ContentLoader
            height={nameLineHeight + gap * 2 + shortDescLineHeight * 2}
            width={496}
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
              y={nameLineHeight + gap}
              rx="3"
              ry="3"
              width="400"
              height={shortDescLineHeight}
            />
            <rect
              x="0"
              y={shortDescLineHeight + nameLineHeight + gap * 1.75}
              rx="3"
              ry="3"
              width="380"
              height={shortDescLineHeight}
            />
          </ContentLoader>
          <Toggle checked={false} disabled />
        </PlaceholderBox>
      </Box>
      <PlaceholderBox
        direction="row"
        pad={{top: 'medium', horizontal: 'large'}}
        flex={{grow: 1}}
        border={{side: 'top', color: 'light-2'}}
        height="46px"
      >
        <ContentLoader
          height={badgeHeight}
          width={badgeWidth * 3 + badgeGap * 2}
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

const UseCase = ({
  dataPointGroups,
  description,
  fetching,
  handleToggleChange,
  highlight,
  name,
  optedIn,
  permissionDetailsParams,
  shortDescription,
}) => {
  const [showMore, setShowMore] = useState(false);
  const [permissionModalVisible, setPermissionModalVisibility] = useState(
    false,
  );

  return (
    <Box
      pad={{vertical: 'medium'}}
      border={{
        color: 'accent-4',
        side: 'all',
        style: highlight ? 'solid' : 'hidden',
      }}
      round="medium"
    >
      <Box direction="row" align="center" flex={{grow: 1}}>
        <Box
          direction="row"
          justify="between"
          width="100vw"
          pad={{horizontal: 'large'}}
        >
          <Box>
            <Text weight="bold" size="xlarge" margin={{bottom: 'small'}}>
              {name}
            </Text>
            <Box pad={{bottom: 'small', top: 'xsmall'}}>
              <Text color="dark-2" margin={{bottom: 'xsmall'}}>
                {shortDescription}
              </Text>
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
          <Toggle
            disabled={fetching}
            checked={optedIn}
            onChange={handleToggleChange}
          />
        </Box>
      </Box>
      <Box flex={{grow: 1}} pad={{bottom: 'medium', horizontal: 'large'}}>
        <Collapsible open={showMore}>
          <Box pad={{vertical: 'small'}}>
            <Text color="dark-2">{description}</Text>
          </Box>
        </Collapsible>
      </Box>
      <Box direction="row" justify="end" margin={{right: 'large'}}>
        <Button
          reverse
          plain
          onClick={() => setPermissionModalVisibility(!permissionModalVisible)}
          label={
            <Box direction="row" justify="end" align="center">
              <FormattedText
                id="use-case.status"
                defaultMessage={
                  fetching ? 'Adding to BlockChain…' : 'Added to BlockChain'
                }
                color="dark-2"
                weight={500}
              />
            </Box>
          }
          icon={
            fetching ? (
              <DatawalletIcon loading={fetching} fill="primary" />
            ) : (
              <BlockChainIcon fill="primary" />
            )
          }
        />
      </Box>
      <Box
        direction="row"
        pad={{top: 'medium', horizontal: 'large'}}
        flex={{grow: 1}}
        border={{side: 'top', color: 'light-2'}}
      >
        {dataPointGroups.map(entry => (
          <Box
            key={entry.id}
            align="center"
            justify="center"
            margin={{horizontal: 'xsmall'}}
            background="light-2"
            round="medium"
          >
            <Button
              label={
                <Text color="dark-2" size="12px">
                  {entry.name}
                </Text>
              }
            />
          </Box>
        ))}
      </Box>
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

UseCase.defaultProps = {
  description: '',
  fetching: false,
  permissionDetailsParams: {},
  highlight: false,
};

UseCase.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string,
  shortDescription: PropTypes.string.isRequired,
  handleToggleChange: PropTypes.func.isRequired,
  optedIn: PropTypes.bool.isRequired,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
      description: PropTypes.string,
    }),
  ).isRequired,
  fetching: PropTypes.bool,
  permissionDetailsParams: PropTypes.shape(PermissionDetailsModal.propTypes),
  highlight: PropTypes.bool,
};

export default UseCase;
