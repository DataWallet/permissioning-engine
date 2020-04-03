import React from 'react';
import {bool, string, node} from 'prop-types';
import styled from 'styled-components';
import {darken} from 'polished';

const A = styled.a`
  &,
  &:visited {
    /* TODO: use theme */
    color: #1a7bff;
    > span {
      /* TODO: use theme */
      color: #1a7bff;
    }
  }

  &:hover {
    /* TODO: use theme */
    color: ${darken(0.2, '#1a7bff')};
    > span {
      /* TODO: use theme */
      color: ${darken(0.2, '#1a7bff')};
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
