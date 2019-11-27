import React, {useState, useEffect} from 'react';
import Brand from '@datawallet/ui/screens/admin/brand';
import * as R from 'ramda';
import Theme from '../state/theme';

export default function Branding() {
  const {theme, saveTheme, saveImage, uploadingImages} = Theme.useContainer();

  const [state, setState] = useState({
    primary: theme.global.colors.primary,
    backgroundOpacity: theme.global.brandSettings.background.opacity,
    backgroundColor: theme.global.brandSettings.background.color,
  });

  const colors = [
    {
      selectedColor: state.primary,
      title: 'Brand Color',
      description: 'Used for links, buttons and highlighted elements.',
      translationId: 'brand-color',
      stateName: 'primary',
    },
    {
      selectedColor: state.backgroundColor,
      title: 'Background Color',
      description: 'Try different combinations with a background image.',
      translationId: 'background-color',
      stateName: 'backgroundColor',
    },
  ];

  useEffect(() => {
    const changes = {};
    if (state.primary !== theme.global.colors.primary) {
      changes.primary = state.primary;
    }
    if (
      state.backgroundOpacity !== theme.global.brandSettings.background.opacity
    ) {
      changes.backgroundOpacity = state.backgroundOpacity;
    }
    if (state.backgroundColor !== theme.global.brandSettings.background.color) {
      changes.backgroundColor = state.backgroundColor;
    }
    saveTheme(changes);
  }, [
    saveTheme,
    state,
    theme.global.brandSettings.background.color,
    theme.global.brandSettings.background.opacity,
    theme.global.colors.primary,
  ]);

  return (
    <Brand
      logo={theme.global.brandSettings.logo.image}
      backgroundImage={theme.global.brandSettings.background.image}
      isUploadingLogo={uploadingImages.logoImage}
      isUploadingBackground={uploadingImages.backgroundImage}
      onLogoChange={file => {
        saveImage('logoImage', file);
      }}
      onBackgroundImageChange={file => {
        saveImage('backgroundImage', file);
      }}
      isLogoUploading={uploadingImages.logoImage}
      isBackgroundImageUpload={uploadingImages.backgroundImage}
      opacity={state.backgroundOpacity}
      onColorChange={idx => color => {
        const c = colors[idx];
        setState(R.assoc(c.stateName, color.hex));
      }}
      onOpacityChange={event => {
        setState(R.assoc('backgroundOpacity', +event.target.value));
      }}
      colors={colors}
    />
  );
}
