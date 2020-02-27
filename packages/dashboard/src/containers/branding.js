import React, {useState, useEffect} from 'react';
import Brand from '@datawallet/ui/screens/admin/brand';
import * as R from 'ramda';
import Company from '../state/company';
import Theme from '../state/theme';

const toState = company => ({
  backgroundOpacity: R.path(
    ['personalization', 'background', 'opacity'],
    company,
  ),
  backgroundColor: R.path(['personalization', 'background', 'color'], company),
  primary: R.path(['personalization', 'primary'], company),
  isSaved: true,
});

export default function Branding() {
  const {company} = Company.useContainer();
  const {theme, saveTheme, saveImage, uploadingImages} = Theme.useContainer();

  const [state, setState] = useState(toState(company));

  useEffect(() => {
    if (company) {
      setState(toState(company));
    }
  }, [company]);

  useEffect(() => {
    if (state.isSaved) {
      return;
    }

    saveTheme(state);
  }, [saveTheme, state]);

  const colors = [
    {
      selectedColor: state.primary || theme.global.brandSettings.primary,
      title: 'Brand Color',
      description: 'Used for links, buttons and highlighted elements.',
      translationId: 'brand-color',
      stateName: 'primary',
    },
    {
      selectedColor:
        state.backgroundColor || theme.global.brandSettings.background.color,
      title: 'Background Color',
      description: 'Try different combinations with a background image.',
      translationId: 'background-color',
      stateName: 'backgroundColor',
    },
  ];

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
      opacity={state.backgroundOpacity || 0}
      onColorChange={idx => color => {
        const c = colors[idx];
        setState(
          R.mergeLeft({
            [c.stateName]: color.hex,
            isSaved: false,
          }),
        );
      }}
      onOpacityChange={event => {
        const {value} = event.target;
        setState(
          R.mergeLeft({
            backgroundOpacity: +value,
            isSaved: false,
          }),
        );
      }}
      colors={colors}
    />
  );
}
