import React, {useState, useEffect, useCallback, useMemo} from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import * as R from 'ramda';
import {
  StripeProvider,
  Elements as StripeElements,
  CardExpiryElement,
  CardCvcElement,
  CardNumberElement,
  injectStripe,
} from 'react-stripe-elements';
import styled from 'styled-components';
import {lighten} from 'polished';
import FormField from '../../form-field';
import Spinner from '../../spinner';
import Stripe from '../../../providers/stripe';
import ReviewCardData from './review-card-data';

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
/**
 * [a-zA-Z\xC0-\uFFFF] // any utf-8 letter
 * followed by a space,dash, or apostrophe
 * repeating 2 to 4 times
 */
const RE_NAME = /^([a-zA-Z\xC0-\uFFFF]{1,60}([ \-']+|$)){2,4}/;

function CardForm({elements, stripe, onChange, cardState}) {
  const {loadStripe} = Stripe.useContainer();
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

  useEffect(() => {
    if (!stripe) {
      loadStripe();
    }
  }, [loadStripe, stripe]);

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
    <div style={{position: 'relative'}}>
      {(!stripe || !ready) && (
        <Box
          background="light-1"
          align="center"
          justify="center"
          style={{position: 'absolute', top: 0, left: 0, zIndex: 10}}
          fill
        >
          <Spinner color="primary" size="48px" />
        </Box>
      )}
      {cardState.paymentMethod && !cardState.complete && (
        <Box pad={{vertical: 'medium'}} gap="small">
          <Text>Currently in-use card:</Text>
          <ReviewCardData
            cardHolderName={
              (
                cardState.paymentMethod.billingDetails ||
                // not camelcased when coming from stripe.js
                cardState.paymentMethod.billing_details
              ).name
            }
            lastFourDigits={cardState.paymentMethod.card.last4}
            expirationMonth={cardState.paymentMethod.card.exp_month}
            expirationYear={cardState.paymentMethod.card.exp_year}
          />
        </Box>
      )}
      <Form onSubmit={handleSubmit} ready={ready}>
        <Box gap="large">
          <Field>
            <FormField
              placeholder="Card Holder Name"
              autoComplete="cc-name"
              value={cardHolder}
              onChange={evt => setCardHolder(evt.target.value)}
              disabled={!ready}
              error={useMemo(() => {
                if (!cardHolder) {
                  return null;
                }
                if (RE_NAME.test(cardHolder)) {
                  return null;
                }
                return 'Invalid name (min. first name, last name)';
              }, [cardHolder])}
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
    </div>
  );
}

CardForm.defaultProps = {
  elements: null,
  stripe: null,
};

CardForm.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  elements: PropTypes.any,
  // eslint-disable-next-line react/forbid-prop-types
  stripe: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  cardState: PropTypes.shape({
    complete: PropTypes.bool,
    paymentMethod: PropTypes.shape({
      billing_details: PropTypes.shape({
        name: PropTypes.string,
      }),
      billingDetails: PropTypes.shape({
        name: PropTypes.string,
      }),
      card: PropTypes.shape({
        last4: PropTypes.string,
        exp_month: PropTypes.number,
        exp_year: PropTypes.number,
      }),
    }),
  }).isRequired,
};

const InjectedCardForm = injectStripe(CardForm);

export default function CardContainer(props) {
  const {stripe} = Stripe.useContainer();

  return (
    <StripeProvider stripe={stripe}>
      <StripeElements>
        <InjectedCardForm {...props} />
      </StripeElements>
    </StripeProvider>
  );
}
