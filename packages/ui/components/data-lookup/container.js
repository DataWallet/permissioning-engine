import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import FormattedText from '../formatted-text';
import Container from '../container';
import Button from '../button';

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

const RequestContainer = ({children, helpUrl, ...props}) => (
  <ResponsivePaddedBox>
    <Container
      justify="center"
      minBoxHeight="initial"
      align="center"
      style={{
        backgroundAttachment: 'fixed',
        position: 'relative',
        background: 'light-1',
      }}
      {...props}
    >
      {children}
      <HelpContainer alignSelf="end">
        <Button
          color="light-1"
          size="small"
          href={helpUrl}
          target="_blank"
          label={<FormattedText id="container.btn.help" />}
        />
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
};

export default RequestContainer;
