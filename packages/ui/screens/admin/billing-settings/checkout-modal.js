import React from 'react';
import {Box, Layer} from 'grommet';
import {Close} from 'grommet-icons';
import styled from 'styled-components';

import Button from '../../../components/button';
import Checkout from '../../../components/dashboard/checkout';

const StyledLayer = styled(Layer)`
  border-radius: 18px;
  position: relative;
  width: 600px;
  background: white;
  overflow: scroll;
`;

const CloseBtnContainer = styled(Box)`
  position: absolute;
  top: 0px;
  right: 10px;
`;

function CheckoutModal({
  subscription,
  sources,
  paymentMethods,
  plans,
  onCheckout,
  onClose,
  allSteps,
}) {
  return (
    <StyledLayer
      margin={{
        vertical: 'large',
      }}
      onEsc={onClose}
      onClickOutside={onClose}
      position="top"
      pad={{horizontal: 'large', top: 'large', bottom: 'small'}}
    >
      <CloseBtnContainer>
        <Button
          onClick={onClose}
          icon={<Close size="small" />}
          plain
          testId="checkout-modal-close-btn"
        />
      </CloseBtnContainer>
      <Box pad={{top: 'medium'}}>
        <Checkout
          subscription={subscription}
          plans={plans}
          onCheckout={onCheckout}
          onClose={onClose}
          allSteps={allSteps}
          sources={sources}
          paymentMethods={paymentMethods}
        />
      </Box>
    </StyledLayer>
  );
}

CheckoutModal.defaultProps = Checkout.defaultProps;

CheckoutModal.propTypes = Checkout.propTypes;

export default CheckoutModal;
