import React, {useCallback, useState} from 'react';
import {string, bool, func} from 'prop-types';
import styled, {keyframes} from 'styled-components';
import {Box, Markdown} from 'grommet';
import {Update, DocumentUpload} from 'grommet-icons';
import {useDropzone} from 'react-dropzone';
import humanReadableByteCount from '@datawallet/common/utils/human-bytes';
import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import Button from '../button';
import Confirm from '../../modals/confirm';

const Rotation = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const RotatingUpdate = styled(Update)`
  animation: ${Rotation} 5s linear infinite forwards;
`;

export default function UploadFile({requestId, isUploading, onUpload, error}) {
  const [showFileConfirm, setShowFileConfirm] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  /**
   * @param {File[]} acceptedFiles
   */
  // eslint-disable-next-line no-underscore-dangle
  function _onDrop(acceptedFiles) {
    setIsDragging(false);
    const file = acceptedFiles[0];
    setShowFileConfirm(file);
  }
  const onDrop = useCallback(_onDrop, []);

  const {getRootProps, getInputProps} = useDropzone({
    onDrop,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
  });

  const showOverlay = isDragging || isUploading;

  return (
    <>
      <Box {...getRootProps()}>
        <input {...getInputProps()} />
        <RoundedBox
          contentBoxStyle={{
            width: 'large',
            pad: {vertical: 'large', horizontal: 'large'},
            border: {
              style: showOverlay ? 'dashed' : 'solid',
              color: showOverlay ? 'primary' : 'light-1',
              size: '4px',
            },
          }}
          render={() => (
            <div style={{position: 'relative'}}>
              <Box
                justify="center"
                align="center"
                width="100%"
                height="100%"
                style={{
                  opacity: showOverlay ? 1 : 0,
                  pointerEvents: 'none',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
              >
                {isDragging && <DocumentUpload size="large" color="primary" />}
                {isUploading && <RotatingUpdate size="large" color="primary" />}
              </Box>
              <Box style={{opacity: showOverlay ? 0.1 : 1}}>
                <FormattedText
                  id="upload-form.title"
                  defaultMessage="Ticket#{requestId} – Data upload"
                  values={{requestId}}
                  weight={500}
                  size="xxlarge"
                  margin={{bottom: 'xsmall'}}
                />
                <Box direction="row" align="center" justify="between">
                  <Box width="55%">
                    <Box pad={{vertical: 'medium'}}>
                      <FormattedText
                        id="upload-form.subtitle"
                        defaultMessage="The data will be uploaded to a secure server and can only be accessed by the consumer who made the request."
                        color="dark-2"
                      />
                      <FormattedText
                        id="upload-form.subtitle"
                        defaultMessage="If you need to, you'll be able to delete the upload and re-upload a new one."
                        color="dark-2"
                      />
                      <FormattedText
                        id="upload-form.subtitle"
                        defaultMessage="Seven days after this ticket is completed and the data becomes available to the consumer, the uploaded file will automatically be deleted from the secure server."
                        color="dark-2"
                      />
                    </Box>
                  </Box>
                  <Box width="40%">
                    <Box round="small" height="3em" justify="center">
                      <Button
                        outline
                        label={
                          <FormattedText
                            id="upload-form.upload-btn"
                            defaultMessage="Upload a file"
                            weight={300}
                          />
                        }
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </div>
          )}
        />
      </Box>
      {showFileConfirm && (
        <Confirm
          onConfirm={() => {
            setShowFileConfirm(null);
            onUpload(showFileConfirm);
            setShowFileConfirm(null);
          }}
          onDismiss={() => {
            setShowFileConfirm(null);
          }}
          renderHeader={() => (
            <Box margin={{bottom: 'xsmall'}}>
              <FormattedText
                id="upload-form.confirm-remove-title"
                defaultMessage={`Ticket#${requestId} – Confirm file upload`}
                size="xxlarge"
                weight={500}
              />
            </Box>
          )}
          renderBody={() => (
            <FormattedText
              id="upload-form.confirm-remove-body"
              defaultMessage={`You are about to upload **${
                showFileConfirm.name
              }** for the ticket ${requestId} (${humanReadableByteCount(
                showFileConfirm.size,
              )} – Last Modified: ${new Date(
                showFileConfirm.lastModified,
              ).toLocaleDateString()}).`}
              as={Markdown}
            />
          )}
        />
      )}
      {error && <Box>TODO: {error}</Box>}
    </>
  );
}

UploadFile.defaultProps = {
  error: null,
};

UploadFile.propTypes = {
  requestId: string.isRequired,
  isUploading: bool.isRequired,
  onUpload: func.isRequired,
  error: string,
};
