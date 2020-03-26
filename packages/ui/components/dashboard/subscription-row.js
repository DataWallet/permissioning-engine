import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text, Button} from 'grommet';
import format from 'date-fns/format';
import capitalize from 'lodash/capitalize';
import styled from 'styled-components';
import {Clock, More} from 'grommet-icons';
import {PopoverMenu} from '../popover-menu';
import FormattedText from '../formatted-text';
import Badge from '../badge';

const BadgeBox = styled.div`
  > div {
    background: ${p => (p.danger ? '#ED4B3D1a' : '#1A7BFF1a')};
    border-color: transparent;

    span {
      color: ${p => (p.danger ? '#ED4B3D' : '#1A7BFF')};
    }
  }
`;

// eslint-disable-next-line react/prop-types
const SubRowPopoverButton = ({items}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <PopoverMenu
      closeMenu={() => setMenuOpen(false)}
      items={items}
      menuOpen={menuOpen}
      position="bottom-centered"
    >
      <Button
        plain
        onClick={() => setMenuOpen(b => !b)}
        pad="0"
        label={
          <Box
            direction="row"
            justify="center"
            align="center"
            width="30px"
            height="30px"
          >
            <More color="dark-2" />
          </Box>
        }
      />
    </PopoverMenu>
  );
};

const Formatter = Intl.NumberFormat('en-US');

export default function SubscriptionRow({
  name,
  isActive,
  trialEndDate,
  isAutoRenewed,
  scheduledUpdate,
  startDate,
  cancelAtPeriodEnd,
  currentPeriodEnd,
  nextInvoice,
  onCancel,
  onUpdateTier,
  onUpdatePaymentMethod,
  readOnly,
}) {
  const dateFormat = 'do LLL yyyy';

  return (
    <Box
      pad={{vertical: 'large', left: 'large', right: 'medium'}}
      style={{position: 'relative'}}
      direction="row"
      align="center"
      gap="small"
    >
      <Box justify="center" width="128px">
        <Text weight={500}>Datawallet CCPA</Text>
        <Text>{capitalize(name)}</Text>
      </Box>
      <Box
        width="240px"
        justify="start"
        align="start"
        direction="row"
        gap="small"
      >
        {isActive && !trialEndDate && (
          <BadgeBox>
            <Badge color="light-2" label="Active" />
          </BadgeBox>
        )}
        {isActive && cancelAtPeriodEnd && (
          <Badge
            color="light-2"
            label={
              <Box direction="row" align="center" gap="small">
                <Clock size="small" />
                <Text>Ends {format(currentPeriodEnd, dateFormat)}</Text>
              </Box>
            }
          />
        )}
        {isActive && trialEndDate && (
          <BadgeBox danger={trialEndDate < new Date()}>
            <Badge
              color="light-2"
              label={
                <Box direction="row" align="center" gap="small">
                  <Clock size="small" />
                  {trialEndDate < new Date() ? (
                    <Text>Trial ended {format(trialEndDate, dateFormat)}</Text>
                  ) : (
                    <Text>Trial ends {format(trialEndDate, dateFormat)}</Text>
                  )}
                </Box>
              }
            />
          </BadgeBox>
        )}
        {!isActive && (
          <Badge
            color="light-2"
            label={
              <Box direction="row" align="center" gap="small">
                <Text>Starts {format(startDate, dateFormat)}</Text>
                <Clock size="small" />
              </Box>
            }
          />
        )}
      </Box>
      <Box justify="center" flex="grow">
        <Text weight={500}>Next invoice</Text>
        {nextInvoice ? (
          <Text>
            US${Formatter.format(nextInvoice.price)}
            <br />
            on {format(nextInvoice.date, dateFormat)}
          </Text>
        ) : (
          <Text>No future invoices</Text>
        )}
      </Box>
      {!readOnly && !trialEndDate && (
        <Box justify="end" direction="row" align="center" gap="medium">
          <Box flex={{shrink: 0}}>
            <SubRowPopoverButton
              items={[
                isActive && {
                  id: 'update-payment-method',
                  label: (
                    <FormattedText
                      id="billing.subscription.update-payment-method"
                      defaultMessage="Update payment method"
                    />
                  ),
                  onClick: onUpdatePaymentMethod,
                },
                isActive &&
                  !scheduledUpdate && {
                    id: 'update-plan',
                    label: (
                      <FormattedText
                        id="billing.subscription.update-plan"
                        defaultMessage="Update plan"
                      />
                    ),
                    onClick: onUpdateTier,
                  },
                {
                  id: 'cancel',
                  label: (
                    <FormattedText
                      color={
                        isAutoRenewed && !scheduledUpdate ? 'alert' : undefined
                      }
                      id={
                        // eslint-disable-next-line no-nested-ternary
                        scheduledUpdate
                          ? 'billing.subscriptions.discard-changes'
                          : isAutoRenewed
                          ? 'billing.subscriptions.cancel'
                          : 'billing.subscriptions.resume'
                      }
                      defaultMessage={
                        // eslint-disable-next-line no-nested-ternary
                        scheduledUpdate
                          ? 'Cancel scheduled change'
                          : isAutoRenewed
                          ? 'Cancel renewal'
                          : 'Auto-renew plan'
                      }
                    />
                  ),
                  onClick: onCancel,
                },
              ].filter(Boolean)}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
}

SubscriptionRow.defaultProps = {
  cancelAtPeriodEnd: false,
  scheduledUpdate: null,
  trialEndDate: null,
  currentPeriodEnd: null,
  nextInvoice: null,
  onUpdateTier: () => {},
  onUpdatePaymentMethod: () => {},
  readOnly: false,
};

SubscriptionRow.propTypes = {
  name: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  trialEndDate: PropTypes.instanceOf(Date),
  isAutoRenewed: PropTypes.bool.isRequired,
  scheduledUpdate: PropTypes.shape({}),
  startDate: PropTypes.instanceOf(Date).isRequired,
  cancelAtPeriodEnd: PropTypes.bool,
  currentPeriodEnd: PropTypes.instanceOf(Date),
  nextInvoice: PropTypes.shape({
    price: PropTypes.number,
    date: PropTypes.any,
  }),
  onCancel: PropTypes.func.isRequired,
  onUpdateTier: PropTypes.func,
  onUpdatePaymentMethod: PropTypes.func,
  readOnly: PropTypes.bool,
};
