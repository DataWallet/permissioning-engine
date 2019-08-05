import React, {useContext} from 'react';
import {render} from 'react-dom';
import styled from 'styled-components';
import {Box, ThemeContext} from 'grommet';
import PropTypes from 'prop-types';

function getCssSize({size, theme}) {
  let cssSize = size;
  if (size in theme.squircle) {
    cssSize = theme.squircle[size].size;
  }
  return cssSize;
}

const SQUIRCLE_NAMESPACE = 'datawallet--squircle';
const clipPathContainerId = `${SQUIRCLE_NAMESPACE}-container`;
const clipPathId = `${SQUIRCLE_NAMESPACE}-clipath-id`;
const ClippedSquircleBox = styled(Box)`
  clip-path: url(#${clipPathId});
  ${({size, theme}) => {
    const cssSize = getCssSize({size, theme});
    return `
      height: ${cssSize};
      width: ${cssSize};
    `;
  }}
`;

const ClipPath = () => (
  <svg viewBox="0 0 88 88" style={{position: 'absolute', left: '1000vw'}}>
    <defs>
      <clipPath
        id={clipPathId}
        clipPathUnits="objectBoundingBox"
        transform="scale(0.011363636363636364, 0.011363636363636364)"
      >
        <path
          d="M-244-200c19.281,0,30,0,37-7s7-17.719,7-37,0-30-7-37-17.719-7-37-7-30,0-37,7-7,17.719-7,37,0,30,7,37S-263.281-200-244-200Z"
          transform="translate(288 288)"
        />
      </clipPath>
    </defs>
  </svg>
);

if (typeof document !== 'undefined') {
  const container = document.getElementById(clipPathContainerId);
  if (!container) {
    const div = document.createElement('div');
    div.id = clipPathContainerId;
    document.body.appendChild(div);
    render(<ClipPath />, div);
  }
}

function Squircle({inverted, borderWidth, size, ...additionalProps}) {
  const theme = useContext(ThemeContext);
  const innerBoxSize = parseInt(getCssSize({size, theme}), 10);
  return (
    <>
      {inverted ? (
        <ClippedSquircleBox {...additionalProps} size={size}>
          <ClippedSquircleBox
            size={`${innerBoxSize - borderWidth * 2}px`}
            {...additionalProps}
            margin="auto"
            background="dark-2"
          />
        </ClippedSquircleBox>
      ) : (
        <ClippedSquircleBox size={size} {...additionalProps} />
      )}
    </>
  );
}

Squircle.defaultProps = {
  borderWidth: 4,
  inverted: false,
  size: 'medium',
};

Squircle.propTypes = {
  borderWidth: PropTypes.number,
  inverted: PropTypes.bool,
  size: PropTypes.string,
  ...Box.propTypes,
};

/**
 * Importing Squircle has a side-effect, it appends an new div.datawallet--squircle-container containing a
 * single svg element (svg.datawallet--squircle-clipath-id) that the <Squircle /> component uses to clip its background
 */
export default Squircle;
