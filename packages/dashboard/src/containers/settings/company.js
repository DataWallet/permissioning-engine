import React from 'react';
import {Box} from 'grommet';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormattedText from '@datawallet/ui/components/formatted-text';

function CompanyProfile() {
  return (
    <Content>
      <RoundedBox
        withShadow
        containerBorder={{flex: 'grow'}}
        contentBoxStyle={{
          width: 'xlarge',
          style: {minHeight: 'calc(100vh - 257px)'},
          pad: {top: 'small'},
        }}
        headerRender={() => (
          <Box
            justify="between"
            align="center"
            direction="row"
            pad={{vertical: '', left: 'large'}}
          >
            <FormattedText
              weight={500}
              size="xxlarge"
              id="settings.company.title"
              defaultMessage="Company Settings"
            />
          </Box>
        )}
        render={() => (
          <Box flex={{shrink: 0}} pad="xlarge">
            HERE BE DRAGONS
          </Box>
        )}
      />
    </Content>
  );
}

export default CompanyProfile;
