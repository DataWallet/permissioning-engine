import React, {useState} from 'react';
import {Set} from 'immutable';
import ManageData from '@datawallet/ui/screens/manage-data';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import { getUseCaseCategories } from '../data/fake-api';

const dataPointGroup = [
  {
    heading: 'GM ID account and vehicle information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
    id: '123',
  },
  {
    heading: 'GM Onstar Services information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
    id: '456',
  },
  {
    heading: 'Vehicle Telemetry information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
    id: '789',
  },
  {
    heading: 'Advertising Partner information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
    id: '147',
  },
];

const requests = [];

export default class ManageDataContainer extends React.Component {
  state = {
    useCaseCategories: [],
    isFetching: true,
    error: null,
  }

  constructor() {
    super();

    this.state.selectedPoints = Set(dataPointGroup.filter(x => x.selected).map(x => x.id));
  }

  setSelected(selectedPoints) {
    this.setState({
      selectedPoints
    })
  }

  async componentDidMount() {
    let response;
    try {
      response = await getUseCaseCategories();

      this.setState({
        isFetching: false,
        useCaseCategories: response,
      })
    }
    catch(error) {
      this.setState({
        isFetching: false,
        error: error,
      })
    }
  }

  render() {
    const {useCaseCategories, isFetching, error, selectedPoints} = this.state;

    if (isFetching) {
      return (
        <Content>
          <Link to="/data">Go back</Link>
          <Box alignContent="center" justify="center">
            <Heading textAlign="center">Loading...</Heading>
          </Box>
        </Content>
      );
    }
  
    if (error) {
      return (
        <Content>
          <Link to="/data">Go back</Link>
          <Box alignContent="center" justify="center">
            <Heading textAlign="center">Uh oh.</Heading>
            {process.env.NODE_ENV && (
              <pre>
                {error.message}
                {error.stack}
              </pre>
            )}
          </Box>
        </Content>
      );
    }
  
    return (
      <ManageData
        useCaseCategories={useCaseCategories}

        dataPointGroup={dataPointGroup.map(x => ({
          ...x,
          selected: selectedPoints.has(x.id),
        }))}
        onDataPointChange={ids => {
          if (selectedPoints.isSuperset(ids)) {
            this.setSelected(selectedPoints.subtract(ids));
          } else {
            this.setSelected(selectedPoints.union(ids));
          }
        }}

        requests={requests}
      />
    );
  }
}
