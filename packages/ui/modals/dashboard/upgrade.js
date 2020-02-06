import React from 'react';
import {Link} from 'react-router-dom';
import PropTypes from 'prop-types';
import {Text, Box, Layer} from 'grommet';
import styled from 'styled-components';
import {DOMAIN} from '@datawallet/constants/urls';
import {Checkmark, Close} from 'grommet-icons';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';
import ExternalLink from '../../components/external-link';

const StyledLayer = styled(Layer)`
  border-radius: 18px;
  position: relative;
  max-width: 600px;
`;

const WelcomeModal = ({companyName, onDismiss}) => {
  const PrimaryLink = ({to, message}) => {
    return (
      <Link to={to} onClick={onDismiss}>
        <Text color="primary" size="large">
          {message}
        </Text>
      </Link>
    );
  };
  PrimaryLink.propTypes = {
    to: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
  };

  // TODO: show internal pricing modal
  const ModalText = () => (
    <div>
      <FormattedText
        id="dashboard.upgrade-modal.text"
        defaultMessage="To access these features you'll need to upgrade your account. A list of all the features offered at each pricing level can be found "
        size="large"
      />
      <ExternalLink href={`https://${DOMAIN}.com/pricing`}>
        <FormattedText
          id="dashboard.upgrade-modal.link"
          defaultMessage="here"
          size="large"
        />
      </ExternalLink>
      <FormattedText id="full-stop" defaultMessage="." size="large" />
    </div>
  );

  return (
    <StyledLayer
      margin={{
        top: 'xlarge',
      }}
      onEsc={onDismiss}
      onClickOutside={onDismiss}
      position="top"
    >
      <Box direction="column">
        <Box direction="row" justify="end">
          <Button
            onClick={onDismiss}
            icon={<Close size="small" />}
            plain
            align="end"
          />
        </Box>
        <Box pad={{horizontal: 'large', bottom: 'medium'}}>
          <FormattedText
            id="dashboard.upgrade-modal.title"
            defaultMessage="Please upgrade your account"
            size="xxlarge"
            weight={500}
            values={{companyName}}
            margin={{bottom: 'xsmall'}}
          />
        </Box>
      </Box>
      <Box pad={{left: 'large', right: 'large'}}>
        <ModalText />
      </Box>
      <Box pad="large">
        <Button
          label={
            <FormattedText
              id="dismiss-modal-button"
              defaultMessage="Got it!"
              color="light-1"
            />
          }
          icon={<Checkmark color="light-1" size="small" />}
          reverseIcon
          onClick={onDismiss}
          pad="small"
          primary
        />
      </Box>
    </StyledLayer>
  );
};

WelcomeModal.propTypes = {
  companyName: PropTypes.string.isRequired,
  onDismiss: PropTypes.func.isRequired,
};

export default WelcomeModal;
