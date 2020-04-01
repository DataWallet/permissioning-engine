import React from 'react';
import {bool, string, node} from 'prop-types';
import styled from 'styled-components';
import {darken} from 'polished';

const A = styled.a`
  &,
  &:visited {
    color: ${props => props.theme.global.colors.primary};
    > span {
      color: ${props => props.theme.global.colors.primary};
    }
  }

  &:hover {
    color: ${props => darken(0.2, props.theme.global.colors.primary)};
    > span {
      color: ${props => darken(0.2, props.theme.global.colors.primary)};
    }
  }
`;

function prefix(url) {
  if (
    url &&
    !url.startsWith('http') &&
    !url.startsWith('/') &&
    !url.startsWith('mailto:')
  ) {
    return `https://${url}`;
  }
  return url;
}

export default function ExternalLink({href, openWindow, ...props}) {
  const targetBlankProps = {
    target: '_blank',
    rel: 'noreferrer noopener',
  };

  return (
    <A href={prefix(href)} {...(openWindow && targetBlankProps)} {...props} />
  );
}

ExternalLink.defaultProps = {
  openWindow: true,
};

ExternalLink.propTypes = {
  href: string.isRequired,
  children: node.isRequired,
  openWindow: bool,
};
