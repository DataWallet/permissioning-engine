import React from 'react';
import StoryRouter from 'storybook-react-router';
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
        companyName="Storybook Corp"
        companyPlan={PLAN_IDS.TIER_1}
        onDisabledItemClick={() => {}}
      >
        <></>
      </Layout>
    </Container>
  ))
  .add('Tier 2', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout
        email="steve@storybook.com"
        companyName="Storybook Corp"
        companyPlan={PLAN_IDS.TIER_2}
        onDisabledItemClick={() => {}}
      >
        <></>
      </Layout>
    </Container>
  ));
