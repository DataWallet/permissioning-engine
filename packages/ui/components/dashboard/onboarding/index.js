import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import Tour from 'reactour';
import styled from 'styled-components';
import Button from '../../button';
import FormattedText from '../../formatted-text';
import ChevronRight from '../../../svg/chevron-right.svg';
import ChevronLeft from '../../../svg/chevron-left.svg';

const ContentBox = ({text}) => (
  <Box width="90%">
    <FormattedText id="on-boarding.content-title" defaultMessage={text} />
  </Box>
);

ContentBox.propTypes = {
  text: PropTypes.string.isRequired,
};

const LastStep = ({onClick}) => (
  <Box>
    <Button
      primary
      onClick={onClick}
      label={
        <FormattedText
          color="white"
          id="on-boarding.last-step"
          defaultMessage="Done"
        />
      }
    />
  </Box>
);

LastStep.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export const ONBOARDING_SETTINGS_STEP = {
  selector: '.settings-menu',
  content: <ContentBox text="Start by adding your company's information." />,
  className: 'settings-menu',
};
export const ONBOARDING_SETTINGS_FORM_STEP = {
  selector: '.settings-form',
  content: (
    <ContentBox text="The information you provide here will be presented to consumers who use the webform." />
  ),
  className: 'settings-form',
  redirect: '/settings/company',
  action: () => {}, // for some reason this is needed for inputs to work
};
export const ONBOARDING_SETTINGS_SAVE_STEP = {
  selector: '.settings-save-btn',
  content: (
    <ContentBox text="Save the changes you've made. They'll go live once your deploy your first version." />
  ),
  className: 'settings-save-btn',
  redirect: '/settings/company',
};
export const ONBOARDING_INTEGRATIONS_STEP = {
  selector: '.integrations',
  content: (
    <ContentBox text="Next, set up how you'll receive consumers' requests." />
  ),
  className: 'integrations',
};
export const ONBOARDING_DATA_REQUESTS_STEP = {
  selector: '.data-requests',
  content: (
    <ContentBox text="You can choose to use our pre-configured Trello boards (recommended), or to use our Data Request Webhooks to set up your own integration into another ticket/task management software." />
  ),
  className: 'data-requests',
  redirect: '/settings/integrations',
};
export const ONBOARDING_CONNECT_TRELLO_STEP = {
  selector: '.trello-connect',
  content: (
    <ContentBox text="Connect your Trello account. If you don't have one, don't worry, it's free and easy to set up; when you click 'Connect', Trello will guide you through the signup and connection process." />
  ),
  className: 'trello-connect',
  redirect: '/settings/integrations/requests/trello/connect',
};
export const ONBOARDING_TRELLO_CREATE_BOARDS_STEP = {
  selector: '.trello-create-boards',
  content: (
    <ContentBox text="Click here to automatically add our DSR workflow templates to your Trello account. The boards come with a tutorial card to show you how to use them." />
  ),
  className: 'trello-create-boards',
  redirect: '/settings/integrations/requests/trello',
};
export const ONBOARDING_VIEW_DEPLOY = {
  selector: '.deploy-view',
  content: (
    <ContentBox text="Here you can see the changes you made to your setup before they're active." />
  ),
  className: 'deploy-view',
  redirect: '/settings/deploy/new',
};

export const ONBOARDING_DEPLOY = {
  selector: '.deploy',
  content: (
    <ContentBox text="Finally, you will need to deploy the changes you made to make them active. This helps you control when consumer-facing updates go live. (Note: unlike other settings, changes to 'Integrations' go live immediately.)" />
  ),
  className: 'deploy',
  redirect: '/settings/deploy/new',
};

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
