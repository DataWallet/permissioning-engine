import React, {useEffect} from 'react';
import Container from '@datawallet/ui/components/container';
import {Route, useHistory} from 'react-router-dom';
import StoryRouter from 'storybook-react-router';
import {storiesOf} from '@storybook/react';
import DevelopersSettings from '@datawallet/ui/screens/admin/developers-settings';
import {PLAN_IDS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';

const router = StoryRouter(
  {},
  {initialEntries: [{pathname: '/settings/developers'}]},
);

const RoutedContainer = ({children}) => (
  <Container boxBackground="light-2" theme={theme}>
    <Route path="/settings/developers/:tab?">{children}</Route>
  </Container>
);

function StoryCredentials() {
  const history = useHistory();

  useEffect(() => {
    history.push('/settings/developers/credentials');
  }, [history]);
  return (
    <RoutedContainer>
      <DevelopersSettings
        company={{
          id: '75442486-0878-440c-9db1-a7006c25a39f',
          planId: PLAN_IDS.TIER_2,
        }}
      />
    </RoutedContainer>
  );
}

storiesOf('Screens/Admin/Developers settings', module)
  .addDecorator(router)
  .add('Snippet - Tier 1', () => {
    return (
      <RoutedContainer>
        <DevelopersSettings
          company={{
            id: '75442486-0878-440c-9db1-a7006c25a39f',
            planId: PLAN_IDS.TIER_1,
          }}
        />
      </RoutedContainer>
    );
  })
  .add('Snippet - Tier 2', () => {
    return (
      <RoutedContainer>
        <DevelopersSettings
          company={{
            id: '75442486-0878-440c-9db1-a7006c25a39f',
            planId: PLAN_IDS.TIER_2,
          }}
        />
      </RoutedContainer>
    );
  })
  .add('Credentials - Tier 2 ', () => {
    return <StoryCredentials />;
  });
