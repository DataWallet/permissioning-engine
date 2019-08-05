import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';

import ChevyLogo from '../../images/chevrolet-logo.png';

const Home = ({onRequestForm, onExisting}) => {
  return (
    <Box
      fill
      direction="row"
      pad={{top: 'large', left: 'xlarge', right: 'large', bottom: 'large'}}
      justify="around"
    >
      <Box
        width="240px"
        height="150px"
        flexShrink={0}
        background={`url(${ChevyLogo})`}
      />

      <Box width="606px">
        <RoundedBox
          flexShrink={0}
          withShadow={false}
          render={() => (
            <Box pad="large">
              <FormattedText
                id="activity.title"
                defaultMessage="Your Data and Chevrolet "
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
                defaultMessage="If you’ve made a previous data lookup request you can check in on its progress too."
                size="large"
                color="dark-2"
                margin={{bottom: 'medium'}}
              />
              <Button
                primary
                onClick={onRequestForm}
                width={null}
                margin={{bottom: 'medium'}}
              >
                Request a data lookup
              </Button>
              <Button onClick={onExisting} width={null} color="dark-4">
                Check an existing request
              </Button>
            </Box>
          )}
        />
      </Box>
    </Box>
  );
};

Home.propTypes = {
  onRequestForm: PropTypes.func.isRequired,
  onExisting: PropTypes.func.isRequired,
};

export default Home;
