import React, {useState} from 'react';
import {Box, TextInput, Button} from 'grommet';
import {FormView, FormViewHide} from 'grommet-icons';

const PasswordInput = ({...props}) => {
  const [reveal, setReveal] = useState(false);
  const Icon = reveal ? FormViewHide : FormView;

  return (
    <Box direction="row" align="end">
      <TextInput plain type={reveal ? 'text' : 'password'} {...props} />
      <Button
        icon={<Icon size="medium" />}
        onClick={() => setReveal(!reveal)}
      />
    </Box>
  );
};

export default PasswordInput;
