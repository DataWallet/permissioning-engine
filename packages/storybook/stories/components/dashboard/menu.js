import React from 'react';
import {action} from '@storybook/addon-actions';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/dashboard/layout';
import {STRIPE_PLAN_IDS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';

storiesOf('Components/Dashboard/Menu', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/settings']}))
  .add('Tier 1', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout
        email="steve@storybook.com"
        company={{
          name: 'Storybook Corp',
          settings: {},
          personalization: {},
        }}
        onDisabledItemClick={() => {}}
        showTour={false}
        startTour={action('start')}
        planId={STRIPE_PLAN_IDS.ESSENTIALS_YEARLY}
        checklistItems={[]}
      >
        <></>
      </Layout>
    </Container>
  ))
  .add('Tier 2', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout
        email="steve@storybook.com"
        company={{
          name: 'Storybook Corp',
          settings: {},
          personalization: {},
        }}
        onDisabledItemClick={() => {}}
        showTour={false}
        startTour={action('start')}
        planId={STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY}
        checklistItems={[]}
      >
        <></>
      </Layout>
    </Container>
  ));
