import React, {useEffect} from 'react';
import R from 'ramda';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import Content from '@datawallet/ui/components/permissioning-app/content';
import RequestsComponent from '@datawallet/ui/screens/user-requests';
import useInterval from '@datawallet/ui/hooks/use-interval';

import Requests from '../state/requests';

function RequestsDisplay({highlightedRequestId, categoryId}) {
  const {error, fetch, fetching, requests} = Requests.useContainer();
  useEffect(() => {
    fetch();
  }, [categoryId, fetch]);
  // TODO: remove me after the demo
  useInterval(fetch, 5000);

  if (fetching && !requests) {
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

  return (
    <RequestsComponent
      highlightedRequestId={highlightedRequestId}
      requests={R.sortBy(request => -request.requestedTs, requests || [])}
    />
  );
}

export default function RequestsContainer({
  match: {
    params: {requestId},
  },
}) {
  return <RequestsDisplay highlightedRequestId={requestId} />;
}
