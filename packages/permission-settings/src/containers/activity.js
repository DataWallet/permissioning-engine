import React from 'react';
import Activity from '@datawallet/ui/screens/activity/';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';
import {getActivity} from '../data/fake-api';

const fakeActivity = [
  {
    id: 1,
    date: '23/08/2019 13:17',
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
  },
  {
    id: 2,
    date: '23/08/2019 13:17',
    useCase: 'Data Download',
    status: 'Requested',
  },
  {
    id: 3,
    date: '23/08/2019 13:17',
    useCase: 'Data Deletion',
    status: 'Complete',
  },
  {
    id: 4,
    date: '23/08/2019 13:17',
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
  },
];

export default class ActivityContainer extends React.Component {
  state = {
    activity: [],
    isFetching: true,
    error: null,
  };

  async componentDidMount() {
    let response;
    try {
      response = await getActivity('patricio');

      this.setState({
        isFetching: false,
        activity: response
          .map(r => ({
            ...r,
            date: new Date(r.date).toLocaleString(),
            status:
              r.status && r.status.charAt(0).toUpperCase() + r.status.slice(1),
          }))
          .reverse()
          .concat(fakeActivity),
      });
    } catch (error) {
      this.setState({
        isFetching: false,
        error,
      });
    }
  }

  render() {
    const {activity, isFetching, error} = this.state;

    if (isFetching) {
      return (
        <Content>
          <Box alignContent="center" justify="center">
            <Heading textAlign="center">Loading...</Heading>
          </Box>
        </Content>
      );
    }

    if (error) {
      return (
        <Content>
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

    return <Activity activities={activity} />;
  }
}
