import React from 'react';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Brand from '@datawallet/ui/screens/admin/brand';
import AcmeLogoImage from '@datawallet/ui/images/acme-logo.png';
import * as R from 'ramda';
import theme from '../../../utils/theme';

class BrandStory extends React.Component {
  state = {
    opacity: 1,
    colors: [
      {
        selectedColor: '#000',
        title: 'Brand Color',
        description: 'Used for links, buttons and highlighted elements.',
        translationId: 'brand-color',
      },
      {
        selectedColor: '#000',
        title: 'Background Color',
        description: 'Try different combinations with a background image.',
        translationId: 'background-color',
      },
      {
        selectedColor: '#000',
        title: 'Alert Color',
        description: 'Used for warning and alert messages.',
        translationId: 'alert-color',
      },
    ],
  };

  setOpacity = opacity => this.setState({opacity});

  setColor = (color, idx) => {
    this.setState(R.assocPath(['colors', idx, 'selectedColor'], color.hex));
  };

  render() {
    const {colors, opacity} = this.state;

    return (
      <Container boxBackground="light-2" theme={theme}>
        <Brand
          logo={AcmeLogoImage}
          backgroundImage={AcmeLogoImage}
          opacity={opacity}
          onOpacityChange={evt => this.setOpacity(evt.target.value)}
          onColorChange={idx => color => this.setColor(color, idx)}
          colors={colors}
          isUploadingBackground={false}
          isUploadingLogo={false}
          onBackgroundImageChange={action('onbgChange')}
          onLogoChange={action('onlogoChange')}
        />
      </Container>
    );
  }
}

storiesOf('Screens/Admin', module).add('Brand - Default', () => {
  return <BrandStory />;
});
