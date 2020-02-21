import React, {useState, useContext} from 'react';
import {string, func, shape} from 'prop-types';
import {Box, Markdown, ThemeContext, Text} from 'grommet';
import styled, {keyframes} from 'styled-components';
import ConfirmModal from '../../modals/confirm';
import FormattedText from '../formatted-text';
import RoundedBox from '../rounded-box';
import Button from '../button';
import CodeSnippet from '../code-snippet';

const checkmarkKeyframes = keyframes`
  0% {
    stroke-dashoffset: 100px;
  }
  100% {
    stroke-dashoffset: 200px;
  }
`;

const circleKeyframes = keyframes`
  0% {
    stroke-dashoffset: 480px;
  }

  100% {
    stroke-dashoffset: 960px;
  }
`;

const colorKeyFrames = keyframes`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 100;
  }
`;

const Polyline = styled.polyline`
  stroke-dasharray: 100px, 100px;
  stroke-dashoffset: 200px;
  animation: ${checkmarkKeyframes} 0.25s ease-in-out 0.7s backwards;
`;
const Circle = styled.circle`
  stroke-dasharray: 480px, 480px;
  stroke-dashoffset: 960px;
  animation: ${circleKeyframes} 0.6s ease-in-out backwards;
`;
const ColoredCircle = styled.circle`
  stroke-dasharray: 480px, 480px;
  stroke-dashoffset: 960px;
  animation: ${colorKeyFrames} 0.6s ease-in-out 0.7s backwards;
`;

export const SuccessCheckmark = () => {
  const {global: globalTheme} = useContext(ThemeContext);
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="154px" height="154px">
      <g fill="none" stroke={globalTheme.colors.primary} strokeWidth="2">
        <Circle cx="77" cy="77" r="72" />
        <ColoredCircle
          fill={globalTheme.colors.primary}
          id="colored"
          cx="77"
          cy="77"
          r="72"
        />
        <Polyline
          className="st0"
          stroke="#fff"
          strokeWidth="10"
          points="43.5,77.8 63.7,97.9 112.2,49.4 "
        />
      </g>
    </svg>
  );
};

export default function FileUploaded({requestId, request, onRemove, error}) {
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const {contentType, lastModifiedAt, uploadedAt, sha512} = request;
  return (
    <>
      <RoundedBox
        contentBoxStyle={{
          width: 'large',
          pad: {vertical: 'large', horizontal: 'large'},
          border: {
            style: 'solid',
            color: 'light-1',
            size: '4px',
          },
        }}
        render={() => (
          <Box>
            <FormattedText
              id="file-uploaded.title"
              defaultMessage="Ticket#{requestId} – Data upload"
              values={{requestId}}
              weight={500}
              size="xxlarge"
              margin={{bottom: 'xsmall'}}
            />
            <Box direction="row" align="start" justify="between">
              <Box width="55%" gap="medium" pad={{vertical: 'medium'}}>
                <FormattedText
                  id="file-uploaded.subtitle"
                  defaultMessage="The data has been uploaded to a secure server and can only be accessed by the consumer who made the request."
                  color="dark-2"
                />
                <FormattedText
                  id="file-uploaded.subtitle"
                  defaultMessage="If you need to, you can delete the current file and re-upload a new one."
                  color="dark-2"
                />
                <FormattedText
                  id="file-uploaded.subtitle"
                  defaultMessage="Seven days after this ticket is completed and the data becomes available to the consumer, the uploaded file will automatically be deleted from the secure server."
                  color="dark-2"
                />
              </Box>
              <Box width="40%">
                <Box round="small" justify="center" align="center">
                  <SuccessCheckmark />
                  <Box margin={{top: 'medium'}}>
                    <Button
                      onClick={() => setShowRemoveModal(true)}
                      label={
                        <FormattedText
                          id="admin-logo-settings.remove-btn"
                          defaultMessage="Delete current upload"
                          weight={300}
                          color="dark-2"
                        />
                      }
                      plain
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box gap="medium">
              <FormattedText
                id="file-uploaded.summary"
                defaultMessage="Uploaded file details"
                weight={500}
                size="large"
              />
              <Box gap="medium">
                <Text>
                  &bull; Last Modified{' '}
                  <CodeSnippet
                    code={new Date(lastModifiedAt).toLocaleString()}
                  />
                </Text>
                <Text>
                  &bull; Uploaded At{' '}
                  <CodeSnippet code={new Date(uploadedAt).toLocaleString()} />
                </Text>
                <Text>
                  &bull; Content Type <CodeSnippet code={contentType} />
                </Text>
                <Text>
                  &bull; SHA512{' '}
                  <CodeSnippet
                    code={sha512}
                    style={{wordBreak: 'break-all', lineHeight: '1.8rem'}}
                  />
                </Text>

                {/* <ClipboardField value={sha512} overflow="hidden" /> */}
              </Box>
            </Box>
          </Box>
        )}
      />

      {showRemoveModal && (
        <ConfirmModal
          alert
          onConfirm={() => {
            setShowRemoveModal(false);
            onRemove();
          }}
          onDismiss={() => setShowRemoveModal(false)}
          renderHeader={() => (
            <Box margin={{bottom: 'xsmall'}}>
              <FormattedText
                id="upload-form.confirm-remove-title"
                defaultMessage="Are you sure?"
                size="xxlarge"
                weight={500}
              />
            </Box>
          )}
          renderBody={() => (
            <FormattedText
              id="upload-form.confirm-remove-body"
              defaultMessage="This will delete the uploaded file from our servers and you will need to upload a new one."
              as={Markdown}
            />
          )}
        />
      )}
      {error && <Box>TODO: {error}</Box>}
    </>
  );
}

FileUploaded.defaultProps = {
  error: null,
  request: {},
};

FileUploaded.propTypes = {
  requestId: string.isRequired,
  onRemove: func.isRequired,
  error: string,
  request: shape({
    contentType: string,
    lastModifiedAt: string,
    uploadedAt: string,
    sha512: string,
  }),
};
