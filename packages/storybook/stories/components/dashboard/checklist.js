import React from 'react';
import {action} from '@storybook/addon-actions';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/dashboard/layout';
import {STRIPE_PLAN_IDS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';

storiesOf('Components/Dashboard/Checklist', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/settings']}))
  .add('Mostly completed', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout
        email="steve@storybook.com"
        showTour={false}
        startTour={action('start')}
        company={{
          id: 'x',
          name: 'Storybook Corp',
          settings: {
            homePageUrl: 'https://homepage.com',
            privacyUrl: 'https://privacy.com',
            phone: '+1 (555) 123-1234',
            serviceHours: '24/7',
            helpUrl: 'https://help.com',
            address: '',
            city: 'Berlin',
            state: 'Berlin',
            zip: '10119',
            email: 'help@email.com',
          },
          personalization: {},
        }}
        companyApiSettings={{webhooks: {permissions: {stuff: 'wow'}}}}
        hasViewedDevelopersPage={false}
        planId={STRIPE_PLAN_IDS.ESSENTIALS_YEARLY}
      >
        <></>
      </Layout>
    </Container>
  ));
