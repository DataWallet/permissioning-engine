import React from 'react';
import PropTypes from 'prop-types';
import {Button, Text, Box, Layer} from 'grommet';
import styled from 'styled-components';
import {Close} from 'grommet-icons';
import FormattedText from '../../components/formatted-text';

const DataBox = styled(Box)`
  display: block;
  flex-shrink: 0;
  user-select: none;
  background-color: rgba(0, 0, 0, 0.85);
  pointer-events: none;
  top: 150px;
  right: 0px;
  bottom: 127px;
  left: 0px;
  overflow: hidden;
  box-shadow: rgb(0, 0, 0) 0px 2px 66px 0px inset;
  will-change: transform;
  transform: none;
`;

const PermissionDetailsModal = ({
  blockChainId,
  blockChainMessage,
  blockNumber,
  date,
  explorerUrl,
  onDismiss,
  transactionHash,
  useCaseId,
  useCaseName,
}) => {
  return (
    <Layer
      margin={{
        top: 'xlarge',
      }}
      onEsc={onDismiss}
      onClickOutside={onDismiss}
      position="top"
    >
      <Box background="light-1" width="large" round="medium">
        <Box
          margin={{bottom: 'medium'}}
          pad={{vertical: 'medium', horizontal: 'large'}}
        >
          <Box align="end" margin={{bottom: 'large'}}>
            <Button onClick={onDismiss} icon={<Close size="small" />} plain />
          </Box>
          <Box>
            <FormattedText
              id="permission-detail-modal.title"
              defaultMessage="Permission written to Blockchain"
              size="xlarge"
              weight="bold"
              margin={{bottom: 'xsmall'}}
            />
            <Text color="dark-2" size="small">
              <FormattedText
                id="permission-detail-modal.subtitle"
                defaultMessage="Written"
                size="small"
              />{' '}
              {date}
            </Text>
          </Box>
        </Box>
        <DataBox pad={{horizontal: 'large', vertical: 'large'}} direction="row">
          <Box>
            <Text color="dark-2">
              {blockChainMessage}
              {'({'}
            </Text>
          </Box>
          <Box margin={{left: 'small', top: 'xsmall'}}>
            <Text color="dark-2">useCaseId: </Text>
          </Box>
          <Box margin={{left: 'medium', top: 'xsmall'}}>
            <Box
              background="#22ccdd"
              width="small"
              round="small"
              justify="center"
              align="center"
              height="1.8em"
            >
              <Text size="small" weight="bold">
                {useCaseName}
              </Text>
            </Box>
            <Text
              color="#22ccdd"
              size="small"
              weight="bold"
              margin={{top: 'small'}}
            >
              {useCaseId}
            </Text>
          </Box>
          <Box margin={{left: 'small', top: 'xsmall'}}>
            <FormattedText
              id="permission-detail-modal.address"
              defaultMessage="address:"
              color="dark-2"
            />
          </Box>
          <Box margin={{left: 'medium', top: 'xsmall'}}>
            <Box
              background="#99cc66"
              width="small"
              round="small"
              justify="center"
              align="center"
              height="1.8em"
            >
              <FormattedText
                id="permission-detail-modal.address"
                defaultMessage="Your Blockchain ID"
                size="small"
                weight="bold"
              />
            </Box>
            <Text
              color="#99cc66"
              size="small"
              weight="bold"
              margin={{top: 'small'}}
            >
              {blockChainId}
            </Text>
          </Box>
          <Box>
            <Text color="dark-2">{')};'}</Text>
          </Box>
          <Box margin={{vertical: 'medium'}}>
            <FormattedText
              id="permission-detail-modal.transaction"
              defaultMessage="You can find this transaction in"
              color="dark-2"
            />
          </Box>
          <Box margin={{bottom: 'medium'}}>
            <FormattedText
              id="permission-detail-modal.transaction"
              defaultMessage="Block Number:"
              color="dark-2"
            />
            <Text color="dark-2" margin={{top: 'xsmall'}}>
              {' '}
              {blockNumber}
            </Text>
          </Box>
          <Box margin={{bottom: 'medium'}}>
            <FormattedText
              id="permission-detail-modal.transaction"
              defaultMessage="With transaction Hash:"
              color="dark-2"
            />
            <Text color="dark-2" margin={{top: 'xsmall'}}>
              {' '}
              {transactionHash}
            </Text>
          </Box>
        </DataBox>
        <Box pad={{vertical: 'large', horizontal: 'large'}}>
          <Box
            background="primary"
            width="medium"
            height="5em"
            justify="center"
            round="small"
          >
            <Button
              label={
                <a
                  href={explorerUrl}
                  rel="noopener noreferrer"
                  style={{
                    color: 'inherit',
                    textDecoration: 'inherit',
                  }}
                  target="_blank"
                >
                  <Text size="large">View in Blockchain Explorer</Text>
                </a>
              }
            />
          </Box>
        </Box>
      </Box>
    </Layer>
  );
};

PermissionDetailsModal.propTypes = {
  blockChainId: PropTypes.string.isRequired,
  blockChainMessage: PropTypes.string.isRequired,
  blockNumber: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  explorerUrl: PropTypes.string.isRequired,
  onDismiss: PropTypes.func.isRequired,
  transactionHash: PropTypes.string.isRequired,
  useCaseId: PropTypes.string.isRequired,
  useCaseName: PropTypes.string.isRequired,
};

export default PermissionDetailsModal;
