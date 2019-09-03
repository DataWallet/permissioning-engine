import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text, Image, RangeInput} from 'grommet';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import ColorSettings from './colors';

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
export default function Brand({
  backgroundImage,
  colors,
  logo,
  opacity,
  onOpacityChange,
  onColorChange,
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
        render={() => (
          <ColorSettings onColorChange={onColorChange} colors={colors} />
        )}
        contentBoxStyle={{
          width: 'large',
        }}
      />
    </Content>
  );
}

Brand.propTypes = {
  ...BackgroundSettings.propTypes,
  ...LogoSettings.propTypes,
  ...ColorSettings.propTypes,
};
