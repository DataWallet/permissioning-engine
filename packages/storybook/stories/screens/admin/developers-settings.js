import React, {useEffect} from 'react';
import Container from '@datawallet/ui/components/container';
import {useHistory} from 'react-router-dom';
import StoryRouter from 'storybook-react-router';
import {storiesOf} from '@storybook/react';
import DevelopersSettings from '@datawallet/ui/screens/admin/developers-settings';
import {PLAN_IDS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';

const router = StoryRouter(
  {},
  {initialEntries: [{pathname: '/settings/developers/snippet'}]},
);

function StoryCredentials() {
  const history = useHistory();

  useEffect(() => {
    history.push('/settings/developers/credentials');
  }, [history]);
  return (
    <Container boxBackground="light-2" theme={theme}>
      <DevelopersSettings
        company={{
          id: '75442486-0878-440c-9db1-a7006c25a39f',
          planId: PLAN_IDS.TIER_2,
        }}
      />
    </Container>
  );
}

storiesOf('Screens/Admin/Developers settings', module)
  .addDecorator(router)
  .add('Snippet - Tier 1', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <DevelopersSettings
          company={{
            id: '75442486-0878-440c-9db1-a7006c25a39f',
            planId: PLAN_IDS.TIER_1,
          }}
        />
      </Container>
    );
  })
  .add('Snippet - Tier 2', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <DevelopersSettings
          company={{
            id: '75442486-0878-440c-9db1-a7006c25a39f',
            planId: PLAN_IDS.TIER_2,
          }}
        />
      </Container>
    );
  })
  .add('Credentials - Tier 2 ', () => {
    return <StoryCredentials />;
  });
