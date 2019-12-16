import React from 'react';
import {Link} from 'react-router-dom';
import PropTypes from 'prop-types';
import {Text, Box, Layer} from 'grommet';
import styled from 'styled-components';
import {Checkmark, Close} from 'grommet-icons';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';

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

  const ModalText = () => (
    <div>
      <FormattedText
        id="welcome-mesage-1"
        defaultMessage="Here you will be able to setup your compliance tools. "
        size="large"
      />
      <FormattedText
        id="welcome-mesage-2"
        defaultMessage="We would advise you
      to start with "
        size="large"
      />
      <PrimaryLink to="/permissions" message="Permissions" />
      <FormattedText
        id="welcome-mesage-3"
        defaultMessage=", then "
        size="large"
      />
      <PrimaryLink to="/data-sources" message="Data Sources" />
      <FormattedText
        id="welcome-mesage-4"
        defaultMessage=" and finally "
        size="large"
      />
      <PrimaryLink to="/data-objects" message="Data Objects" />
      <FormattedText
        id="welcome-mesage-5"
        defaultMessage=". You can choose the branding that your users will see in "
        size="large"
      />
      <PrimaryLink to="/branding" message="Branding" />
      <FormattedText
        id="welcome-mesage-6"
        defaultMessage=", invite people to your team and choose their roles in "
        size="large"
      />
      <PrimaryLink to="/team" message="Team" />
      <FormattedText
        id="welcome-mesage-7"
        defaultMessage=" and setup integrations to your favourite tools in "
        size="large"
      />
      <PrimaryLink to="/integrations" message="Integrations" />
      <FormattedText id="welcome-mesage-8" defaultMessage="." size="large" />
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
      <Box direction="column" flex={{shrink: 0}}>
        <Button
          onClick={onDismiss}
          icon={<Close size="small" />}
          plain
          align="end"
        />
        <Box pad={{horizontal: 'large'}}>
          <FormattedText
            id="permission-detail-modal.title"
            defaultMessage="Welcome to your {companyName} admin dashboard"
            size="xxlarge"
            weight={500}
            values={{companyName}}
            margin={{bottom: 'xsmall'}}
          />
        </Box>
      </Box>
      <Box pad="large">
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
