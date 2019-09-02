import React, {useState} from 'react';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Brand from '@datawallet/ui/screens/admin/brand';
import ChevyLogoImage from '@datawallet/ui/images/chevrolet-logo.png';
import theme from '../../../utils/theme';

function BrandStory() {
  const [opacity, setOpcity] = useState(1);
  return (
    <Container boxBackground="light-2" theme={theme}>
      <Brand
        logo={ChevyLogoImage}
        backgroundImage={ChevyLogoImage}
        opacity={opacity}
        onOpacityChange={evt => setOpcity(evt.target.value)}
        colors={{brandColor: '#000', backgroundColor: '#c8c8c8', alert: 'red'}}
      />
    </Container>
  );
}

storiesOf('Screens/Admin', module).add('Brand - Default', () => {
  return <BrandStory />;
});
