import React, {useState} from 'react';
import {action} from '@storybook/addon-actions';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/dashboard/layout';
import {STRIPE_PLAN_IDS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';

const layoutProps = {
  email: 'steve@storybook.com',
  showTour: false,
  startTour: action('start'),
  company: {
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
  },
  companyApiSettings: {webhooks: {permissions: {stuff: 'wow'}}},
  planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
};

const CheckListContainer = ({checked}) => {
  const [checkedItems, setCheckedItems] = useState(checked);
  return (
    <Container boxBackground="light-2" theme={theme}>
      <Layout
        {...layoutProps}
        checklistItems={[
          {
            textId: 'text-id-1',
            textDefault: 'First item',
            checked: checkedItems.includes('1'),
            onClick: () => setCheckedItems(checkedItems.concat('1')),
          },
          {
            textId: 'text-id-2',
            textDefault: 'Second item',
            checked: checkedItems.includes('2'),
            onClick: () => setCheckedItems(checkedItems.concat('2')),
          },
          {
            textId: 'text-id-3',
            textDefault: 'Third item',
            checked: checkedItems.includes('3'),
            onClick: () => setCheckedItems(checkedItems.concat('3')),
          },
          {
            textId: 'text-id-4',
            textDefault: 'Fourth item',
            checked: checkedItems.includes('4'),
            onClick: () => setCheckedItems(checkedItems.concat('4')),
          },
          {
            textId: 'text-id-5',
            textDefault: 'Fifth item',
            checked: checkedItems.includes('5'),
            onClick: () => setCheckedItems(checkedItems.concat('5')),
          },
          {
            textId: 'text-id-6',
            textDefault: 'Sixth item',
            checked: checkedItems.includes('6'),
            onClick: () => setCheckedItems(checkedItems.concat('6')),
          },
        ]}
      />
    </Container>
  );
};

storiesOf('Components/Dashboard/Checklist', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/']}))
  .add('Initial', () => <CheckListContainer checked={[]} />)
  .add('In progress', () => <CheckListContainer checked={['2', '4']} />)
  .add('Already done', () => (
    <CheckListContainer checked={['1', '2', '3', '4', '5', '6']} />
  ));
