import React from 'react';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import DraftDiff from '@datawallet/ui/screens/admin/versions/draft-diff';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import theme from '../../../utils/theme';

const draftDiff = {
  useCases: [
    {
      edit: {
        title: 'erg',
        optInByDefault: false,
        longDescription: 'qerg',
        shortDescription: 'eqrg',
        dataPointGroups: [],
      },
      type: 'ADDED',
      original: {
        title: 'erg',
        optInByDefault: false,
        longDescription: 'qerg',
        shortDescription: 'eqrg',
        dataPointGroups: [],
      },
      displayOrderIndex: [1, 2],
    },
    {
      edit: {
        title: 'erg',
        optInByDefault: false,
        longDescription: 'qerg',
        shortDescription: 'eqrg',
        dataPointGroups: [],
      },
      type: 'DELETE',
      original: {
        title: 'erg',
        optInByDefault: false,
        longDescription: 'qerg',
        shortDescription: 'eqrg',
        dataPointGroups: [],
      },
      displayOrderIndex: [0, 3],
    },
    {
      displayOrderIndex: [2, 1],
      edit: {
        title: 'editeed',
        optInByDefault: true,
        longDescription: 'qerg',
        shortDescription: 'eqrg',
        dataPointGroups: [],
      },
      type: 'EDIT',
      original: {
        title: 'erg',
        optInByDefault: false,
        longDescription: 'qerg',
        shortDescription: 'eqrg',
        dataPointGroups: [],
      },
    },
  ],
  categories: [
    {
      displayOrderIndex: [2, 1],
      type: 'ADDED',
      title: 'eqrg',
      description: 'eqrg',
    },
    {
      displayOrderIndex: [3, 0],
      type: 'DELETE',
      title: 'eqrg',
      description: 'eqrg',
    },
    {
      displayOrderIndex: [0, 4],
      type: 'EDIT',
      title: 'eqrg',
      description: 'eqrg',
      prevTitle: 'blabla',
      prevDescription: 'bla',
    },
  ],
  dataSources: [],
  dataPointGroups: [],
};

storiesOf('Screens/Admin/Versions', module)
  .add('Draft diff - Empty', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <RoundedBox
          contentBoxStyle={{width: 'xlarge'}}
          headerPadding={{}}
          render={() => (
            <DraftDiff
              onInputChange={action('change')}
              pauseTour={action('pause')}
              description="Description"
              diff={{
                useCases: [],
                categories: [],
                dataPointGroups: [],
                dataSources: [],
              }}
              businessCategories={[]}
              onDeployClick={action('deploy')}
            />
          )}
        />
      </Container>
    );
  })
  .add('Draft diff - With changes all types', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <RoundedBox
          contentBoxStyle={{width: 'xlarge'}}
          headerPadding={{}}
          render={() => (
            <DraftDiff
              onInputChange={action('change')}
              pauseTour={action('pause')}
              description="Description"
              diff={draftDiff}
              businessCategories={[]}
              onDeployClick={action('deploy')}
            />
          )}
        />
      </Container>
    );
  });
