import React, {useState, useEffect} from 'react';
import DataRequest from '@datawallet/ui/components/dashboard/integrations/data-request';
import * as Providers from '@datawallet/ui/components/dashboard/integrations/data-request/providers';
import Container from '@datawallet/ui';
import {action} from '@storybook/addon-actions';
import * as integrationImages from '@datawallet/ui/images/integrations';
import theme from '../../../../utils/theme';

function slowResolve(thing, ms = 1000) {
  return new Promise(resolve => setTimeout(() => resolve(thing), ms));
}

function StoryContainer(props) {
  return (
    <Container
      boxBackground="light-2"
      theme={theme}
      align="center"
      pad={{top: 'xlarge'}}
      {...props}
    />
  );
}

function StoryTrello() {
  const boards = Array(10)
    .fill(0)
    .map((x, i) => ({label: `board${i + 1}`, value: `${i + 1}`}));
  const [lists, setLists] = useState(null);

  const [currentRequestType, setRequestType] = useState('download');
  const [state, setState] = useState({});

  useEffect(() => {
    if (!state.selectedBoard) {
      return;
    }
    slowResolve(
      Array(10)
        .fill(0)
        .map((x, i) => ({
          label: `board${state.selectedBoard}--column${i + 1}`,
          value: `${i + 1}`,
        })),
    ).then(setLists);
  }, [state]);

  useEffect(() => {
    setState({});
  }, [currentRequestType]);

  function onChange(requestType) {
    setRequestType(requestType);
    return type => {
      if (type === 'board') {
        return ({value}) => setState(s => ({...s, selectedBoard: value}));
      }
      if (type === 'initial') {
        return ({value}) => setState(s => ({...s, selectedInitialList: value}));
      }
      if (type === 'final') {
        return ({value}) => setState(s => ({...s, selectedFinalList: value}));
      }
      if (type === 'final') {
        return ({value}) => setState(s => ({...s, selectedSuccessList: value}));
      }
      if (type === 'final') {
        return ({value}) => setState(s => ({...s, selectedFailureList: value}));
      }
      return null;
    };
  }
  return (
    <DataRequest
      srcSet={integrationImages.trello}
      onSave={action('save')}
      DownloadRequests={() => (
        <Providers.trello.DownloadRequests
          {...state}
          boards={boards}
          lists={lists}
          onChange={onChange('download')}
        />
      )}
      DeletionRequests={() => (
        <Providers.trello.DeletionRequests
          {...state}
          boards={boards}
          lists={lists}
          onChange={onChange('delete')}
        />
      )}
      LookupRequests={() => (
        <Providers.trello.LookupRequests
          {...state}
          boards={boards}
          lists={lists}
          onChange={onChange('lookup')}
        />
      )}
    />
  );
}

export default () => {
  return (
    <StoryContainer>
      <StoryTrello />
    </StoryContainer>
  );
};
