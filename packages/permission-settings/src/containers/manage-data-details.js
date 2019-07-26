import React from 'react';
import {Link} from 'react-router-dom';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';
import { useGetUseCaseCategory } from '../utils/hooks';

export default function ManageDataDetailsContainer({
  match: {
    params: {id},
  },
}) {
  const {response, fetching, error} = useGetUseCaseCategory(id);

  if (fetching) {
    return <ManageDataDetailsPlaceholder />;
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

  const {useCases, name, description} = response;
  return (
    <ManageDataDetails title={name} subtitle={description} useCases={useCases} />
  );
}
