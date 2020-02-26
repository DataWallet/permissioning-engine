import React, {useCallback, useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text, Image, RangeInput} from 'grommet';
import {useDropzone} from 'react-dropzone';
import styled, {keyframes} from 'styled-components';
import {Update} from 'grommet-icons';
import Confirm from '../../../modals/confirm';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import ColorSettings from './colors';

const Rotation = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const RotatingUpdate = styled(Update)`
  animation: ${Rotation} 5s linear infinite forwards;
`;

const UploadBox = styled(Box)`
  position: relative;

  div {
    position: absolute;
    width: 100%; /* border-width * 2 */
    height: 100%;
    top: 0;
    left: 0;
    background-color: rgba(255, 255, 255, 0.7);
  }
`;

function ImageChanger({image, onImageChange, isUploading}) {
  const onDrop = useCallback(
    async acceptedFiles => {
      const file = acceptedFiles[0];
      onImageChange(file);
    },
    [onImageChange],
  );

  const {getRootProps, getInputProps} = useDropzone({
    onDrop,
  });
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  return (
    <>
      <Box {...getRootProps()}>
        <input {...getInputProps()} />
        <UploadBox
          width="170px"
          height="104px"
          margin={{bottom: 'medium'}}
          isUploading
        >
          <Image
            fit="cover"
            src={image}
            style={{border: `1px solid #e3e3e8`, borderRadius: '5px'}}
          />
          <Box
            round="xsmall"
            align="center"
            justify="center"
            border={{
              style: 'dashed',
              color: isUploading ? 'primary' : 'transparent',
              size: '4px',
            }}
            style={{opacity: isUploading ? 1 : 0}}
          >
            <RotatingUpdate size="large" color="primary" />
          </Box>
        </UploadBox>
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
      </Box>
      <Box align="center" pad={{top: 'small'}}>
        <Button
          onClick={image ? () => setShowRemoveModal(true) : null}
          disabled={!image || isUploading}
          label={
            <FormattedText
              id="admin-logo-settings.remove-btn"
              defaultMessage="Remove image"
              weight={300}
              color={image ? 'primary' : 'light-1'}
            />
          }
          plain
        />
      </Box>
      {showRemoveModal && (
        <Confirm
          alert
          onConfirm={() => {
            onImageChange(null);
            setShowRemoveModal(false);
          }}
          onDismiss={() => setShowRemoveModal(false)}
          renderHeader={() => (
            <Box margin={{bottom: 'xsmall'}}>
              <FormattedText
                id="admin-logo-settings.confirm-remove-title"
                defaultMessage="Are you sure?"
                size="xxlarge"
                weight={500}
              />
            </Box>
          )}
          renderBody={() => (
            <FormattedText
              id="admin-logo-settings.confirm-remove-body"
              defaultMessage="This will delete your image from our servers and you will need to upload a new one."
            />
          )}
        />
      )}
    </>
  );
}
ImageChanger.defaultProps = {
  isUploading: false,
};

ImageChanger.propTypes = {
  isUploading: PropTypes.bool,
  image: PropTypes.node.isRequired,
  onImageChange: PropTypes.func.isRequired,
};

function LogoSettings({logo, onLogoChange, isUploading}) {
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
        <ImageChanger
          image={logo}
          onImageChange={onLogoChange}
          isUploading={isUploading}
        />
      </Box>
    </Box>
  );
}

LogoSettings.propTypes = {
  logo: PropTypes.node.isRequired,
  onLogoChange: PropTypes.func.isRequired,
};

function BackgroundSettings({
  opacity,
  onOpacityChange,
  backgroundImage,
  onBackgroundImageChange,
  isUploading,
}) {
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
            defaultMessage="PNG or JPG 1920x1080 works best"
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
        <ImageChanger
          image={backgroundImage}
          onImageChange={onBackgroundImageChange}
          isUploading={isUploading}
        />
      </Box>
    </Box>
  );
}
BackgroundSettings.defaultProps = {
  isUploading: false,
};

BackgroundSettings.propTypes = {
  backgroundImage: PropTypes.node.isRequired,
  isUploading: PropTypes.bool,
  opacity: PropTypes.number.isRequired,
  onOpacityChange: PropTypes.func.isRequired,
  onBackgroundImageChange: PropTypes.func.isRequired,
};

export default function Brand({
  backgroundImage,
  colors,
  logo,
  opacity,
  onOpacityChange,
  onColorChange,
  onBackgroundImageChange,
  onLogoChange,
  isUploadingLogo,
  isUploadingBackground,
}) {
  return (
    <Content>
      <RoundedBox
        render={() => (
          <LogoSettings
            logo={logo}
            onLogoChange={onLogoChange}
            isUploading={isUploadingLogo}
          />
        )}
        contentBoxStyle={{
          width: 'xlarge',
          pad: {vertical: 'medium', horizontal: 'large'},
        }}
      />
      <RoundedBox
        render={() => (
          <BackgroundSettings
            onBackgroundImageChange={onBackgroundImageChange}
            backgroundImage={backgroundImage}
            opacity={opacity}
            onOpacityChange={onOpacityChange}
            isUploading={isUploadingBackground}
          />
        )}
        contentBoxStyle={{
          width: 'xlarge',
          pad: {vertical: 'large', horizontal: 'large'},
        }}
      />
      <RoundedBox
        render={() => (
          <ColorSettings onColorChange={onColorChange} colors={colors} />
        )}
        contentBoxStyle={{
          width: 'xlarge',
        }}
      />
    </Content>
  );
}

Brand.propTypes = {
  ...BackgroundSettings.propTypes,
  ...LogoSettings.propTypes,
  ...ColorSettings.propTypes,
  isUploadingLogo: PropTypes.bool.isRequired,
  isUploadingBackground: PropTypes.bool.isRequired,
};
