import React, {useEffect} from 'react';
import {Link} from 'react-router-dom';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';

import Requests from '../state/requests';

function RequestsDisplay({categoryId}) {
  const {error, fetch, fetching, requests} = Requests.useContainer();
  useEffect(() => fetch(), [categoryId]);

  if (fetching || !requests) {
    return <div>Loading</div>;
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

  return <pre>{JSON.stringify(requests, null, 2)}</pre>;
}

export default function RequestsContainer() {
  return (
    <Requests.Provider>
      <RequestsDisplay />
    </Requests.Provider>
  );
}
