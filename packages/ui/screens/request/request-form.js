import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import Back from '../../components/back';
import Button from '../../components/button';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import EmailForm from '../../components/request/email-form';

const Header = () => (
  <RoundedBox
    withShadow={false}
    render={() => (
      <Box pad="large">
        <FormattedText
          id="activity.title"
          defaultMessage="Request a Data Lookup"
          margin={{bottom: 'medium'}}
          size="2em"
          weight="bold"
        />
        <FormattedText
          id="activity.subtitle"
          defaultMessage="If you think you might have data with us, you can ask us to take a look into our systems to check. If we find something we’ll give you options to download or delete your data."
          size="large"
          color="dark-2"
          margin={{bottom: 'small'}}
        />
        <FormattedText
          id="activity.subtitle"
          defaultMessage="We’ll automatically delete and data gathered during this request within 24 hours of it being processed."
          size="large"
          color="dark-2"
          margin={{bottom: 'medium'}}
        />
      </Box>
    )}
  />
);

const RequestForm = ({onSubmit}) => {
  const [emails, setEmails] = useState(['']);

  function submit() {
    onSubmit({});
  }

  return (
    <Box width="606px" alignSelf="center">
      <Back url="/" />
      <Header />
      <EmailForm emails={emails} setEmails={setEmails} />
      <Button onClick={submit} width={null} margin={{bottom: 'large'}}>
        Continue
      </Button>
    </Box>
  );
};

RequestForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default RequestForm;
