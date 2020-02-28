import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import Tour from 'reactour';
import styled from 'styled-components';
import ChevronRight from '../../svg/chevron-right.svg';
import ChevronLeft from '../../svg/chevron-left.svg';
import LastStep from './last-step-btn';

const StyledTour = styled(Tour)`
  nav {
    flex-wrap: nowrap;
  }
`;

export default function Onboarding({endTour, ...props}) {
  return (
    <StyledTour
      showCloseButton={false}
      disableDotsNavigation
      rounded={18}
      lastStepNextButton={<LastStep onClick={endTour} />}
      nextButton={
        <Box width="28px" height="28px">
          <ChevronRight />
        </Box>
      }
      prevButton={
        <Box width="28px" height="28px">
          <ChevronLeft />
        </Box>
      }
      {...props}
    />
  );
}

Onboarding.propTypes = {
  endTour: PropTypes.func.isRequired,
};
