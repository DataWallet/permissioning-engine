import React from 'react';
import styled from 'styled-components';
import {CircleInformation} from 'grommet-icons';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import FormattedText from '../formatted-text';
import Container from '../container';
import Button from '../button';

const InfoBadge = styled(CircleInformation)``;

const HelpBox = styled(Box)`
  transition: background ease 0.3s;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.3);
  &:hover {
    color: ${props => props.theme.global.colors['dark-1']};
    background: ${props => props.theme.global.colors['light-3']};
  }
  > ${InfoBadge} {
    position: absolute;
    top: -10px;
    right: -10px;
    height: 20px;
    width: 20px;
    border-radius: 100%;
    stroke: ${props => props.theme.global.colors['light-1']};
    path {
      fill: ${props => props.theme.global.colors.alert};
    }
  }
`;

const HelpContainer = styled(Box)`
  margin-right: 18px;
  position: relative;
  bottom: initial;
  right: initial;

  @media (min-width: 577px) {
    position: fixed;
    bottom: 24px;
    right: 24px;
  }
`;

const ResponsivePaddedBox = styled.div`
  padding: 0 0;
  @media (min-width: 577px) {
    padding: 96px 0;
  }
`;

const RequestContainer = ({
  children,
  helpUrl,
  showTour,
  tourEnded,
  tourOpen,
  startTour,
  ...props
}) => (
  <ResponsivePaddedBox>
    <Container
      justify="center"
      align="center"
      style={{backgroundAttachment: 'fixed', position: 'relative'}}
      {...props}
    >
      {children}
      <HelpContainer gap="small">
        {(showTour || tourEnded) && (
          <HelpBox
            background="light-1"
            round="10px"
            pad={{vertical: 'xsmall', horizontal: 'small'}}
          >
            {!tourOpen && !tourEnded && <InfoBadge />}
            <Button
              plain
              onClick={startTour}
              label={
                <FormattedText
                  id="layout.start-tour"
                  defaultMessage="Tutorial"
                />
              }
            />
          </HelpBox>
        )}
        <HelpBox alignSelf="end">
          <Button
            color="light-1"
            size="small"
            href={helpUrl}
            target="_blank"
            label={<FormattedText id="container.btn.help" />}
          />
        </HelpBox>
      </HelpContainer>
    </Container>
  </ResponsivePaddedBox>
);

RequestContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  helpUrl: PropTypes.string.isRequired,
  showTour: PropTypes.bool.isRequired,
  tourOpen: PropTypes.bool.isRequired,
  tourEnded: PropTypes.bool.isRequired,
  startTour: PropTypes.func.isRequired,
};

export default RequestContainer;
