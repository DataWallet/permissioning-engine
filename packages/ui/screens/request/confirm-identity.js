import React from 'react';
import PropTypes from 'prop-types';
import {Box, Paragraph, Form, FormField, Heading} from 'grommet';
import Button from '../../components/button';

const Confirm = ({code, valid, onConfirm}) => {
  return (
    <Box justify="center" align="center">
      <Heading>Confirm your identity</Heading>

      <Paragraph>
        You should receive a code by email or on your phone depending on what
        you specified in the previous form.
      </Paragraph>

      <Paragraph>
        Please enter this code in the field below so we can start gathering your
        data.
      </Paragraph>

      <Form onSubmit={e => onConfirm(e.target.elements.code.value)}>
        <FormField
          value={code}
          name="code"
          placeholder="Enter your code here"
        />
        {valid === false && (
          <Paragraph color="status-critical">
            The code your entered is not correct.
          </Paragraph>
        )}
        <Button type="submit">Confirm</Button>
      </Form>
    </Box>
  );
};

Confirm.defaultProps = {
  code: '',
};

Confirm.propTypes = {
  code: PropTypes.string,
  valid: PropTypes.bool.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default Confirm;
