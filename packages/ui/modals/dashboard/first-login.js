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
const CloseBtnContainer = styled(Box)`
  position: absolute;
  top: 0px;
  right: 10px;
`;

const WelcomeModal = ({companyName, onDismiss}) => {
  const UnderlinedLink = ({to, message}) => {
    return (
      <Link to={to} onClick={onDismiss}>
        <Text
          color="primary"
          size="large"
          style={{textDecoration: 'underline'}}
        >
          {message}
        </Text>
      </Link>
    );
  };
  UnderlinedLink.propTypes = {
    to: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
  };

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
            defaultMessage={`Welcome to your ${companyName} admin dashboard`}
            size="xxlarge"
            weight={500}
            margin={{bottom: 'xsmall'}}
          />
        </Box>
        <CloseBtnContainer>
          <Button onClick={onDismiss} icon={<Close size="small" />} plain />
        </CloseBtnContainer>
      </Box>
      <Box pad="medium">
        <Text id="welcome-message" size="large">
          Here you will be able to setup your compliance tools. We would advise
          you to start with{' '}
          <UnderlinedLink to="/data-sources" message="Data Sources" /> then{' '}
          <UnderlinedLink to="/data-objects" message="Data Objects" /> and
          finally <UnderlinedLink to="/permissions" message="Permissions" />.
          You can choose the branding that your users will see in{' '}
          <UnderlinedLink to="/branding" message="Branding" />, invite people to
          your team and choose their roles in{' '}
          <UnderlinedLink to="/team" message="Team" /> and setup integrations to
          your favourite tools in{' '}
          <UnderlinedLink to="/integrations" message="Integrations" />.
        </Text>
      </Box>
      <Box pad="small">
        <Button
          label={
            <FormattedText
              id="dismiss-modal-button"
              defaultMessage="Got it!"
              color="light-1"
            />
          }
          icon={<Checkmark size="small" />}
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
