import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';

const Home = ({companyName, onRequestForm, onExisting}) => {
  return (
    <LogoBox>
      <RoundedBox
        withShadow={false}
        render={() => (
          <Box pad="large">
            <FormattedText
              id="home.title"
              defaultMessage="Your Data and {companyName}"
              values={{
                companyName,
              }}
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="home.subtitle1"
              defaultMessage="If you think you might have data with us, you can ask us to take a look into our systems to check. If we find something we’ll give you options to download or delete your data."
              size="large"
              color="dark-2"
              margin={{bottom: 'small'}}
            />
            <FormattedText
              id="home.subtitle2"
              defaultMessage="If you’ve made a previous data lookup request you can check in on its progress too."
              size="large"
              color="dark-2"
              margin={{bottom: 'large'}}
            />

            <Button
              primary
              onClick={onRequestForm}
              margin={{bottom: 'medium'}}
              label={
                <FormattedText
                  id="home.btn.request"
                  defaultMessage="Request a data lookup"
                  color="light-1"
                />
              }
            />
            <Button
              onClick={onExisting}
              color="dark-4"
              label={
                <FormattedText
                  id="home.btn.existing"
                  color="dark-2"
                  defaultMessage="Check an existing request"
                />
              }
            />
          </Box>
        )}
      />
    </LogoBox>
  );
};

Home.propTypes = {
  onRequestForm: PropTypes.func.isRequired,
  onExisting: PropTypes.func.isRequired,
  companyName: PropTypes.string.isRequired,
};

export default Home;
