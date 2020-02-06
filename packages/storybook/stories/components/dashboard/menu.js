import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/dashboard/layout';
import theme from '../../../utils/theme';

storiesOf('Components/Dashboard/Menu', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/data']}))
  .add('Default', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout
        email="steve@storybook.com"
        companyName="Storybook Corp"
        menuItems={[
          {
            textId: '1',
            textDefault: 'Item 1',
            to: '/click1',
            disabled: false,
          },
          {
            textId: '2',
            textDefault: 'Item 2',
            to: '/click2',
            disabled: false,
          },
          {
            textId: '3',
            textDefault: 'Item 3 (disabled)',
            to: '/click3',
            disabled: true,
          },
        ]}
        profileItems={[
          {
            textId: '1',
            textDefault: 'Settings 1',
            to: '/clickSettings1',
            disabled: false,
          },
          {
            textId: '2',
            textDefault: 'Settings 2',
            to: '/clickSettings2',
            disabled: false,
          },
          {
            textId: '3',
            textDefault: 'Settings 3 (disabled)',
            to: '/clickSettings3',
            disabled: true,
          },
        ]}
        onDisabledItemClick={() => {}}
      >
        <></>
      </Layout>
    </Container>
  ));
