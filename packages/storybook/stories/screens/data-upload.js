import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import UploadFile from '@datawallet/ui/components/data-upload/upload-file';
import FileUploaded from '@datawallet/ui/components/data-upload/file-uploaded';
import theme from '../../utils/theme';

const emptySha =
  'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e';

const StoryBox = props => (
  <Container boxBackground="dark-2" theme={theme} margin="auto" {...props} />
);
StoryBox.displayName = 'StoryBox';

storiesOf('Screens/Data Upload', module)
  .add('Empty', () => (
    <StoryBox>
      <UploadFile
        isUploading={false}
        requestId="123"
        onUpload={action('onUpload')}
        error={null}
      />
    </StoryBox>
  ))
  .add('Empty - Uploading', () => (
    <StoryBox>
      <UploadFile
        requestId="123"
        onUpload={action('onUpload')}
        isUploading
        error={null}
      />
    </StoryBox>
  ))
  .add('Empty - Error', () => (
    <StoryBox>
      <UploadFile
        isUploading={false}
        requestId="123"
        onUpload={action('onUpload')}
        error="How noes. This is a very bad error."
      />
    </StoryBox>
  ))
  .add('File Uploaded', () => (
    <StoryBox>
      <FileUploaded
        onRemove={action('remove')}
        error={null}
        requestId="123"
        request={{
          contentType: 'application/json',
          lastModifiedAt: new Date(
            0 + new Date(0).getTimezoneOffset() * 60 * 1000,
          ).toUTCString(),
          sha512: emptySha,
        }}
      />
    </StoryBox>
  ))
  .add('File Uploaded - Error', () => (
    <StoryBox>
      <FileUploaded
        onRemove={action('remove')}
        error="This is an error dang!"
        requestId="123"
        request={{
          contentType: 'application/json',
          lastModifiedAt: new Date(
            0 + new Date(0).getTimezoneOffset() * 60 * 1000,
          ).toUTCString(),
          sha512: emptySha,
        }}
      />
    </StoryBox>
  ));
