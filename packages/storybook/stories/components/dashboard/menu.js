import React from 'react';
import StoryRouter from 'storybook-react-router';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/dashboard/layout';
import {PLAN_IDS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';

storiesOf('Components/Dashboard/Menu', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/settings']}))
  .add('Tier 1', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout
        email="steve@storybook.com"
        company={{
          name: 'Storybook Corp',
          planId: PLAN_IDS.TIER_1,
          settings: {},
          personalization: {},
        }}
        onDisabledItemClick={() => {}}
        showTour={false}
        startTour={action('')}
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
          planId: PLAN_IDS.TIER_2,
          settings: {},
          personalization: {},
        }}
        onDisabledItemClick={() => {}}
        showTour={false}
        startTour={action('')}
      >
        <></>
      </Layout>
    </Container>
  ));
