import React from 'react';
import PropTypes from 'prop-types';
import {Text, Box, Layer} from 'grommet';
import styled from 'styled-components';
import {Close} from 'grommet-icons';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';

const paramColors = ['primary', 'dark-2'];

const TxDetailsContainer = styled(Box)`
  font-family: GT-America-Mono;
`;

const StyledLayer = styled(Layer)`
  border-radius: 18px;
  position: relative;
  max-width: 600px;
`;
const CloseBtnContainer = styled(Box)`
  position: absolute;
  top: 0px;
  right: 10px;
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
    <StyledLayer
      margin={{
        top: 'xlarge',
      }}
      onEsc={onDismiss}
      onClickOutside={onDismiss}
      position="top"
    >
      <Box
        pad={{horizontal: 'large', top: 'large', bottom: 'medium'}}
        direction="row"
        justify="between"
        flex={{shrink: 0}}
      >
        <Box>
          <FormattedText
            id="permission-detail-modal.title"
            defaultMessage="Transaction written to Blockchain"
            size="xxlarge"
            weight="500"
            margin={{bottom: 'xsmall'}}
          />
          <Box direction="row" gap="xsmall">
            <FormattedText
              id="permission-detail-modal.subtitle"
              defaultMessage="Written"
              color="dark-2"
            />
            <Text color="dark-2">{new Date(date).toLocaleString()}</Text>
          </Box>
        </Box>
        <CloseBtnContainer>
          <Button onClick={onDismiss} icon={<Close size="small" />} plain />
        </CloseBtnContainer>
      </Box>
      <TxDetailsContainer
        pad={{horizontal: 'medium', vertical: 'medium'}}
        direction="column"
        background="dark-1"
        flex={{shrink: 0}}
      >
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
                  <Text color="light-1">{param.description}</Text>
                </Box>
              )}
              <Text color="dark-2" margin={{top: 'small'}}>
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
            defaultMessage="You can find this transaction in Block Number:"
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
      </TxDetailsContainer>
      <Box pad={{vertical: 'medium', horizontal: 'medium'}} width="medium">
        <Button
          primary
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
              <FormattedText
                id="permission-details-modal.expoler-btn"
                defaultMessage="View in Blockchain Explorer"
                size="large"
                color="light-1"
              />
            </a>
          }
        />
      </Box>
    </StyledLayer>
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
