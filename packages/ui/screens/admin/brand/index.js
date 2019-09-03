import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text, Image, RangeInput} from 'grommet';
import {BlockPicker} from 'react-color';
import Popover from 'react-tiny-popover';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';

function LogoSettings({logo}) {
  return (
    <Box direction="row" justify="between">
      <Box>
        <FormattedText
          id="admin-logo-settings.title"
          defaultMessage="Wallet Logo"
          weight={500}
          size="xxlarge"
          margin={{bottom: 'xsmall'}}
        />
        <FormattedText
          id="admin-logo-settings.subtitle"
          defaultMessage="PNG or JPG 480x300 works best"
          color="dark-2"
        />
      </Box>
      <Box>
        <Box width="170px" height="104px" margin={{bottom: 'medium'}}>
          <Image fit="contain" src={logo} />
        </Box>
        <Box round="small" height="3em" justify="center">
          <Button
            outline
            label={
              <FormattedText
                id="admin-logo-settings.upload-btn"
                defaultMessage="Upload an image"
                weight={300}
              />
            }
          />
        </Box>
        <Box align="center" pad={{top: 'small'}}>
          <Button
            label={
              <FormattedText
                id="admin-logo-settings.remove-btn"
                defaultMessage="Remove image"
                weight={300}
                color="primary"
              />
            }
            plain
          />
        </Box>
      </Box>
    </Box>
  );
}

LogoSettings.propTypes = {
  logo: PropTypes.node.isRequired,
};

function BackgroundSettings({opacity, onOpacityChange, backgroundImage}) {
  return (
    <Box direction="row" justify="between">
      <Box>
        <Box>
          <FormattedText
            id="admin-background-settings.title"
            defaultMessage="Background Image"
            weight={500}
            size="xxlarge"
            margin={{bottom: 'xsmall'}}
          />
          <FormattedText
            id="admin-background-settings.subtitle"
            defaultMessage="PNG or JPG 480x300 works best"
            color="dark-2"
          />
        </Box>
        <Box margin={{vertical: 'large'}}>
          <Box direction="row" gap="xsmall">
            <Text color="dark-1">{opacity * 100}%</Text>
            <FormattedText
              id="admin-background-settings.opacity"
              defaultMessage="Opacity"
              color="dark-1"
              margin={{bottom: 'small'}}
            />
          </Box>
          <RangeInput
            value={opacity}
            onChange={onOpacityChange}
            min={0}
            max={1}
            step={0.1}
          />
        </Box>
      </Box>
      <Box>
        <Box width="170px" height="104px" margin={{bottom: 'medium'}}>
          <Image
            fit="contain"
            src={backgroundImage}
            opacity={String(opacity)}
          />
        </Box>
        <Box round="small" height="3em" justify="center">
          <Button
            outline
            label={
              <FormattedText
                id="admin-logo-settings.upload-btn"
                defaultMessage="Upload an image"
                weight={300}
              />
            }
          />
        </Box>
        <Box align="center" pad={{top: 'small'}}>
          <Button
            label={
              <FormattedText
                id="admin-logo-settings.remove-btn"
                defaultMessage="Remove image"
                weight={300}
                color="primary"
              />
            }
            plain
          />
        </Box>
      </Box>
    </Box>
  );
}
BackgroundSettings.propTypes = {
  backgroundImage: PropTypes.node.isRequired,

  opacity: PropTypes.number.isRequired,
  onOpacityChange: PropTypes.func.isRequired,
};
function ColorSettings({colors: {brandColor}}) {
  const [isPickingBrandColor, setIsPickingBrandColor] = useState(false);

  return (
    <Box justify="between" gap="medium">
      <Box
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large'}}
      >
        <FormattedText
          id="admin-colors-settings.title"
          defaultMessage="Colors"
          weight={500}
          size="xxlarge"
          margin={{bottom: 'xsmall'}}
        />
      </Box>
      <Box
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large'}}
        direction="row"
        justify="between"
      >
        <Box>
          <FormattedText
            id="admin-colors-settings.brand-color-title"
            defaultMessage="Brand Color"
            weight={500}
            size="large"
            margin={{bottom: 'xsmall'}}
          />
          <FormattedText
            id="admin-colors-settings.brand-color-description"
            defaultMessage="Used for links, buttons and highlighted elements."
            weight={400}
            size="medium"
            color="dark-2"
            margin={{bottom: 'xsmall'}}
          />
        </Box>
        <Box>
          <Popover
            padding={10}
            onClickOutside={() => setIsPickingBrandColor(false)}
            position="bottom"
            isOpen={isPickingBrandColor}
            content={<BlockPicker />}
          >
            <Box
              round="small"
              background={brandColor}
              width="35px"
              onClick={() => setIsPickingBrandColor(true)}
              height="35px"
            />
          </Popover>
        </Box>
      </Box>
      <Box
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large'}}
      >
        <FormattedText
          id="admin-colors-settings.title"
          defaultMessage="Colors"
          weight={500}
          size="xxlarge"
          margin={{bottom: 'xsmall'}}
        />
      </Box>
    </Box>
  );
}
ColorSettings.propTypes = {
  colors: PropTypes.shape({
    brandColor: PropTypes.string,
    backgroundColor: PropTypes.string,
    alertColor: PropTypes.string,
  }).isRequired,
};
export default function Brand({
  backgroundImage,
  colors,
  logo,
  opacity,
  onOpacityChange,
}) {
  return (
    <Content>
      <RoundedBox
        render={() => <LogoSettings logo={logo} />}
        contentBoxStyle={{
          width: 'large',
          pad: {vertical: 'large', horizontal: 'large'},
        }}
      />
      <RoundedBox
        render={() => (
          <BackgroundSettings
            backgroundImage={backgroundImage}
            opacity={opacity}
            onOpacityChange={onOpacityChange}
          />
        )}
        contentBoxStyle={{
          width: 'large',
          pad: {vertical: 'large', horizontal: 'large'},
        }}
      />
      <RoundedBox
        render={() => <ColorSettings colors={colors} />}
        contentBoxStyle={{width: 'large', pad: {vertical: 'large'}}}
      />
    </Content>
  );
}

Brand.propTypes = {
  ...BackgroundSettings.propTypes,
  ...LogoSettings.propTypes,
  ...ColorSettings.propTypes,
};
