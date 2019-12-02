import React from 'react';
import {Box} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';

const LearnMore = () => {
  return (
    <Content>
      <RoundedBox
        render={() => (
          <Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              border={{side: 'bottom', color: 'light-6'}}
              align="center"
              gap="small"
            >
              <Box gap="small" direction="row">
                <FormattedText
                  id="learn.title"
                  defaultMessage="Your data rights"
                  size="xlarge"
                  weight="bold"
                />
              </Box>
              <Box gap="small" direction="row">
                <FormattedText
                  id="learn.description"
                  defaultMessage="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                  size="large"
                />
              </Box>
            </Box>
          </Box>
        )}
      />
    </Content>
  );
};

export default LearnMore;
