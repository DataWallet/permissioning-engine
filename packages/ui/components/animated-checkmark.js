import React, {useContext} from 'react';
import {string} from 'prop-types';
import {ThemeContext} from 'grommet';
import styled, {keyframes} from 'styled-components';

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

const AnimatedCheckmark = ({size}) => {
  const {global: globalTheme} = useContext(ThemeContext);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 154 154"
    >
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

AnimatedCheckmark.defaultProps = {
  size: '154px',
};

AnimatedCheckmark.propTypes = {
  size: string,
};

export default AnimatedCheckmark;
