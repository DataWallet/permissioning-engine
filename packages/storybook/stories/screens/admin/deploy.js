import React from 'react';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import DraftDiff from '@datawallet/ui/screens/admin/versions/draft-diff';
import theme from '../../../utils/theme';

storiesOf('Screens/Admin/Deploy', module).add('Deploy- Default', () => {
  return (
    <Container boxBackground="light-2" theme={theme}>
      <DraftDiff
        onInputChange={action('input change')}
        description="Desc"
        diff={{
          categories: [],
          dataPointsGroup: [],
          dataSources: [],
          useCases: [],
        }}
        onDeployClick={action('on deploy')}
      />
    </Container>
  );
});
