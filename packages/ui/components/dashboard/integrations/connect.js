import React from 'react';
import {Box, Image, Text} from 'grommet';
import {func, string, arrayOf} from 'prop-types';
import RoundedBox from '../../rounded-box';
import FormattedText from '../../formatted-text';
import Button from '../../button';
import {ONBOARDING_CONNECT_TRELLO_STEP} from '../onboarding';

export default function Connect({name, srcSet, onConnect}) {
  return (
    <RoundedBox
      contentBoxStyle={{width: 'xlarge'}}
      headerPadding={{horizontal: 'large', bottom: 'large', top: 'medium'}}
      className={ONBOARDING_CONNECT_TRELLO_STEP.className}
      headerRender={() => (
        <Box direction="row" align="center" justify="between" width="600px">
          <Image
            srcSet={srcSet
              .map((url, index) => `${url} ${index + 1}x`)
              .join(', ')}
            height={80}
            width={180}
          />
          <Button
            onClick={onConnect}
            size="large"
            primary
            label={
              <Box pad={{horizontal: 'medium'}}>
                <FormattedText
                  id="integrations.data-request.connect"
                  defaultMessage="Connect"
                  color="white"
                />
              </Box>
            }
          />
        </Box>
      )}
      render={() => (
        <Box pad={{top: 'medium', bottom: 'large', horizontal: 'large'}}>
          <Text color="dark-2">
            {' '}
            To start using {name}, please connect {name} to your Datawallet
            account.
          </Text>
        </Box>
      )}
    />
  );
}

Connect.defaultProps = {
  srcSet: [],
};

Connect.propTypes = {
  name: string.isRequired,
  srcSet: arrayOf(string),
  onConnect: func.isRequired,
};
