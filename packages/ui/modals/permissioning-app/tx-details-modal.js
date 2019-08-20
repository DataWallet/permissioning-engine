import React from 'react';
import PropTypes from 'prop-types';
import {Button, Text, Box, Layer} from 'grommet';
import styled from 'styled-components';
import {Close} from 'grommet-icons';
import FormattedText from '../../components/formatted-text';

const paramColors = ['#22ccdd', '#99cc66'];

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
  font-family: 'GT-America-Mono';
`;

const TxDetailsModal = ({
  blockChainMessage,
  blockChainMessageParams,
  blockNumber,
  date,
  explorerUrl,
  onDismiss,
  transactionHash,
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
              defaultMessage="Transaction written to Blockchain"
              size="xxlarge"
              weight="500"
              margin={{bottom: 'xsmall'}}
            />
            <Text color="dark-2" size="small">
              <FormattedText
                id="permission-detail-modal.subtitle"
                defaultMessage="Written"
                size="small"
              />{' '}
              {new Date(date).toLocaleString()}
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
          {blockChainMessageParams.map((param, i) => (
            <>
              <Box margin={{left: 'small', top: 'xsmall'}}>
                <Text color="dark-2">{param.name}: </Text>
              </Box>
              <Box margin={{left: 'medium', top: 'xsmall'}}>
                {param.description && (
                  <Box
                    background={paramColors[i % paramColors.length]}
                    width="fit-content"
                    pad={{vertical: 'xsmall', horizontal: 'small'}}
                    round="xsmall"
                    justify="center"
                    align="center"
                  >
                    <Text size="small">{param.description}</Text>
                  </Box>
                )}
                <Text
                  color={paramColors[i % paramColors.length]}
                  size="small"
                  weight="bold"
                  margin={{top: 'small'}}
                >
                  {param.value}
                </Text>
              </Box>
            </>
          ))}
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

TxDetailsModal.propTypes = {
  blockChainMessage: PropTypes.string.isRequired,
  blockChainMessageParams: PropTypes.arrayOf(
    PropTypes.shape({
      description: PropTypes.string,
      name: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ).isRequired,
  blockNumber: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  explorerUrl: PropTypes.string.isRequired,
  onDismiss: PropTypes.func.isRequired,
  transactionHash: PropTypes.string.isRequired,
};

export default TxDetailsModal;
