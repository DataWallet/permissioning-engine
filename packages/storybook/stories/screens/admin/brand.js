import React from 'react';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Brand from '@datawallet/ui/screens/admin/brand';
import ChevyLogoImage from '@datawallet/ui/images/chevrolet-logo.png';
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
    const {colors} = this.state;
    const newColors = R.update(
      idx,
      {...colors[idx], selectedColor: color.hex},
      colors,
    );
    this.setState({colors: newColors});
  };

  render() {
    const {colors, opacity} = this.state;

    return (
      <Container boxBackground="light-2" theme={theme}>
        <Brand
          logo={ChevyLogoImage}
          backgroundImage={ChevyLogoImage}
          opacity={opacity}
          onOpacityChange={evt => this.setOpacity(evt.target.value)}
          onColorChange={idx => color => this.setColor(color, idx)}
          colors={colors}
        />
      </Container>
    );
  }
}

storiesOf('Screens/Admin', module).add('Brand - Default', () => {
  return <BrandStory />;
});
