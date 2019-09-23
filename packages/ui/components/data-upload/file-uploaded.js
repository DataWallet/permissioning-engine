import React, {useState, useContext} from 'react';
import {string, func} from 'prop-types';
import {Box, Markdown, ThemeContext} from 'grommet';
import styled, {keyframes} from 'styled-components';
import ConfirmModal from '../../modals/confirm';
import FormattedText from '../formatted-text';
import RoundedBox from '../rounded-box';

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

const SuccessCheckmark = () => {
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

// eslint-disable-next-line
export default function FileUploaded({requestId, request, onRemove, error}) {
  const [showRemoveModal, setShowRemoveModal] = useState(false);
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
          <Box align="center" width="100%" justify="center">
            <SuccessCheckmark />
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
              defaultMessage="This will delete the previously upload document or zip from our servers and you will need to upload a new one **immediately**."
              as={Markdown}
            />
          )}
        />
      )}
    </>
  );
}

FileUploaded.defaultProps = {
  error: null,
};

FileUploaded.propTypes = {
  requestId: string.isRequired,
  onRemove: func.isRequired,
  error: string,
};
