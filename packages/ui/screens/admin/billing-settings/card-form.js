import React, {useState, useEffect, useCallback} from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import * as R from 'ramda';
import {
  CardExpiryElement,
  CardCvcElement,
  CardNumberElement,
  injectStripe,
} from 'react-stripe-elements';
import styled from 'styled-components';
import {lighten} from 'polished';
import FormField from '../../../components/form-field';

const Placeholder = styled.span`
  position: absolute;
  left: 25px;
  font-size: 16px;
  top: 24px;
  transition: 0.2s all;
  pointer-events: none;
`;

const Field = styled.div`
  position: relative;
`;

const Form = styled.form`
  input,
  .StripeElement {
    -webkit-flex: 1;
    -ms-flex: 1;
    flex: 1;
    font-size: 16px;
    height: 19px;
    font-weight: 400;
    padding-top: 29px;
    padding-bottom: 16px;
    padding-top: 28px;
    padding-bottom: 12px;
    padding-left: 22px;
    padding-right: 24px;
    border: 2px solid;
    border-color: ${p =>
      p.ready
        ? p.theme.global.colors['light-5']
        : p.theme.global.colors['light-3']};
    border-radius: 10px;
    margin-bottom: 4px;
    outline: none;
    color: ${p => (p.ready ? '#212121' : '#bebebe')};
    background-color: ${p =>
      p.ready ? 'transparent' : p.theme.global.colors['light-3']};

    &:not(.StripeElement--empty) + ${Placeholder} {
      top: 10px;
      font-size: 13px;
    }

    &.StripeElement--invalid {
      border-color: ${props => props.theme.global.colors.alert};
    }
    &.StripeElement--focus:not(.StripeElement--invalid) {
      border-color: ${props => props.theme.global.colors.primary};
    }
  }

  ${Placeholder} {
    color: ${p =>
      p.ready
        ? p.theme.global.colors['dark-3']
        : lighten(0.1, p.theme.global.colors['dark-3'])};
  }
`;

function CardForm({elements, stripe, onChange}) {
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState({});
  const [cardExp, setCardExp] = useState({});
  const [cardCvc, setCardCvc] = useState({});
  const [readyElements, setReadyElements] = useState({
    cardHolder: true,
    cardNumber: false,
    cardExp: false,
    cardCvc: false,
  });

  function handleSubmit(evt) {
    evt.preventDefault();
  }

  const getPaymentMethod = useCallback(
    async ({name}) => {
      try {
        const {paymentMethod} = await stripe.createPaymentMethod({
          type: 'card',
          card: elements.getElement('cardNumber'),
          billing_details: {name},
        });

        return {paymentMethod, error: null};
      } catch (err) {
        return {paymentMethod: null, error: err};
      }
    },
    [elements, stripe],
  );

  useEffect(() => {
    const payload = {
      complete:
        cardHolder &&
        cardNumber.complete &&
        cardExp.complete &&
        cardCvc.complete,
      paymentMethod: null,
      error: null,
    };
    if (payload.complete) {
      getPaymentMethod({name: cardHolder}).then(({paymentMethod, error}) => {
        onChange({
          paymentMethod,
          error,
          complete: paymentMethod && !error,
        });
      });
    } else {
      onChange(payload);
    }
  }, [
    cardHolder,
    cardCvc.complete,
    cardExp.complete,
    cardNumber.complete,
    getPaymentMethod,
    onChange,
  ]);

  const ready = Object.values(readyElements).every(Boolean);

  return (
    <Form onSubmit={handleSubmit} ready={ready}>
      <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
        <Field>
          <FormField
            placeholder="Card Holder"
            value={cardHolder}
            onChange={evt => setCardHolder(evt.target.value)}
            disabled={!ready}
          />
        </Field>

        <Field>
          <CardNumberElement
            placeholder=""
            onChange={setCardNumber}
            onReady={() => setReadyElements(R.assoc('cardNumber', true))}
          />
          <Placeholder>Card Number</Placeholder>
          {cardNumber.error && (
            <Text color="alert" margin={{left: 'small', top: 'small'}}>
              {cardNumber.error.message}
            </Text>
          )}
        </Field>

        <Field>
          <CardExpiryElement
            placeholder=""
            onChange={setCardExp}
            onReady={() => setReadyElements(R.assoc('cardExp', true))}
          />
          <Placeholder>Expiry</Placeholder>
          {cardExp.error && (
            <Text color="alert" margin={{left: 'small', top: 'small'}}>
              {cardExp.error.message}
            </Text>
          )}
        </Field>

        <Field>
          <CardCvcElement
            placeholder=""
            onChange={setCardCvc}
            onReady={() => setReadyElements(R.assoc('cardCvc', true))}
          />
          <Placeholder>CVC</Placeholder>
          {cardCvc.error && (
            <Text color="alert" margin={{left: 'small', top: 'small'}}>
              {cardCvc.error.message}
            </Text>
          )}
        </Field>
      </Box>
    </Form>
  );
}

CardForm.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  elements: PropTypes.any.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  stripe: PropTypes.any.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default injectStripe(CardForm);
