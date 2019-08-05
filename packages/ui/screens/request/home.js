import React from 'react';
import PropTypes from 'prop-types';
import {Box, Paragraph, Heading} from 'grommet';
import Button from '../../components/button';

const Home = ({onAccount, onRequestForm}) => {
  return (
    <Box justify="center" align="center">
      <Heading>Welcome</Heading>

      <Paragraph>You can access your data in two ways:</Paragraph>

      <Button onClick={onAccount} mb={2}>
        Create an official GM account or use an existing one
      </Button>

      <Button onClick={onRequestForm}>
        Request your information without an account
      </Button>
    </Box>
  );
};

Home.propTypes = {
  onAccount: PropTypes.func.isRequired,
  onRequestForm: PropTypes.func.isRequired,
};

export default Home;
