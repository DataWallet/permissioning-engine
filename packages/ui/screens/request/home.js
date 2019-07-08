import React from 'react';
import {Link} from 'react-router-dom';
import {Box, Paragraph, Heading} from 'grommet';

const Home = () => {
  return (
    <Box justify="center" align="center">
      <Heading>Welcome</Heading>

      <Paragraph>You can access your data in two ways:</Paragraph>

      <Link to="/account">
        Create an official GM account or use an existing one
      </Link>

      <Link to="/request-form">
        Request your information without an account
      </Link>
    </Box>
  );
};

export default Home;
