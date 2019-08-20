import React, {useState} from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Brand from '@datawallet/ui/screens/admin/brand';
import theme from '../../../utils/theme';
import StoryIntl from '../../../utils/story-intl';
import ChevyLogoImage from '@datawallet/ui/images/chevrolet-logo.png';


storiesOf('Screens/Admin', module)
  .add('Brand - Default', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Brand logo={ChevyLogoImage} />
      </Container>
    );
  });
