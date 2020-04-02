import React, {useState, useEffect} from 'react';
import {MemoryRouter} from 'react-router-dom';
import {Switch, Redirect, Route} from 'react-router';
import {ACTIONS} from '@datawallet/constants/cosmos';
import DataRequest from '@datawallet/ui/components/dashboard/integrations/data-request';
import * as Providers from '@datawallet/ui/components/dashboard/integrations/data-request/providers';
import Container from '@datawallet/ui/components/container';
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

function StoryTrello({match, apiSettings}) {
  const boards = Array(10)
    .fill(0)
    .map((x, i) => ({label: `board${i + 1}`, value: `${i + 1}`}));
  const [lists, setLists] = useState(null);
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
  }, [match.params.requestType]);

  function onChange(type) {
    if (type === 'board') {
      return ({value}) => setState(s => ({...s, selectedBoard: value}));
    }
    if (type === 'initial') {
      return ({value}) => setState(s => ({...s, selectedInitialList: value}));
    }
    if (type === 'final') {
      return ({value}) => setState(s => ({...s, selectedFinalList: value}));
    }
    if (type === 'success') {
      return ({value}) => setState(s => ({...s, selectedSuccessList: value}));
    }
    if (type === 'failure') {
      return ({value}) => setState(s => ({...s, selectedFailureList: value}));
    }
    if (type === 'error') {
      return ({value}) => setState(s => ({...s, selectedErrorList: value}));
    }
    return null;
  }

  const Components = {
    [ACTIONS.DOWNLOAD]: Providers.trello.DownloadRequests,
    [ACTIONS.DELETE]: Providers.trello.DeletionRequests,
    [ACTIONS.LOOKUP]: Providers.trello.LookupRequests,
  };
  const Component = Components[match.params.requestType];

  return (
    <DataRequest
      name="Trello"
      description="Trello"
      apiName="trello"
      srcSet={integrationImages.trello}
      onSave={action('save')}
      apiSettings={apiSettings}
      baseURL=""
    >
      <Component
        onChange={onChange}
        boards={boards}
        lists={lists}
        disabled={false}
        {...state}
      />
    </DataRequest>
  );
}

export default () => {
  return (
    <StoryContainer>
      <MemoryRouter>
        <Switch>
          <Route
            path="/settings/integrations/trello/:requestType?"
            component={StoryTrello}
          />
          <Route
            render={() => <Redirect to="/integrations/trello/download" />}
          />
        </Switch>
      </MemoryRouter>
    </StoryContainer>
  );
};

export const DangAlreadyInUse = () => {
  return (
    <StoryContainer>
      <MemoryRouter>
        <Switch>
          <Route
            path="/settings/integrations/trello/:requestType?"
            component={props => (
              <StoryTrello
                {...props}
                apiSettings={{
                  salesforce: {download: true, lookup: true, delete: true},
                }}
              />
            )}
          />
          <Route
            render={() => (
              <Redirect to="/settings/integrations/trello/download" />
            )}
          />
        </Switch>
      </MemoryRouter>
    </StoryContainer>
  );
};
