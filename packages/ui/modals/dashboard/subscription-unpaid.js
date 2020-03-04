import React from 'react';
import {Link} from 'react-router-dom';
import PropTypes from 'prop-types';
import {Text, Box, Layer} from 'grommet';
import styled from 'styled-components';
import {Close} from 'grommet-icons';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';
import Spinner from '../../components/spinner';

const StyledLayer = styled(Layer)`
  border-radius: 18px;
  position: relative;
  max-width: 600px;
  background: white;
`;

const SubscriptionUnpaidModal = ({
  companyName,
  onDismiss,
  loading,
  children,
}) => {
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
        id="unpaid-mesage-1"
        defaultMessage="Please add a payment method to be able to continue serving DSRs."
        size="large"
      />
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
      <Box direction="row" flex={{shrink: 0}} justify="between">
        <Box pad={{horizontal: 'large', top: 'medium'}}>
          <FormattedText
            id="permission-detail-modal.title"
            defaultMessage="Trial has ended"
            size="xxlarge"
            weight={500}
            values={{companyName}}
            margin={{bottom: 'xsmall'}}
          />
        </Box>
        <Button
          onClick={onDismiss}
          icon={<Close size="small" />}
          plain
          align="end"
        />
      </Box>
      <Box pad="large">
        <ModalText />
      </Box>
      <Box pad="medium">
        {loading ? (
          <Box align="center" pad="xlarge" justify="center">
            <Spinner color="primary" size="48px" />
          </Box>
        ) : (
          children
        )}
      </Box>
    </StyledLayer>
  );
};

SubscriptionUnpaidModal.propTypes = {
  companyName: PropTypes.string.isRequired,
  onDismiss: PropTypes.func.isRequired,
  children: PropTypes.arrayOf(PropTypes.element).isRequired,
  loading: PropTypes.bool.isRequired,
};

export default SubscriptionUnpaidModal;
