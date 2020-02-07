import React, {useRef} from 'react';
import {string, arrayOf, bool, shape, node, func} from 'prop-types';
import styled from 'styled-components';
import {Box, Text} from 'grommet';
import {NavLink} from 'react-router-dom';

import FormattedText from '../../formatted-text';

export const MenuLink = styled(NavLink)`
  span ~ svg {
    fill: currentColor;
    stroke: currentColor;
  }

  > div {
    color: ${props => props.theme.global.colors['dark-2']};
  }
  &:hover,
  &.active {
    > div {
      color: ${props => props.theme.global.colors['dark-1']};
    }
  }
  > [type='accordion'] {
    max-height: 0;
    padding: 0;
    overflow: hidden;
  }

  &.active > [type='accordion'] {
    max-height: initial;
    padding: 18px 0 18px 18px;
    a > div {
      color: ${props => props.theme.global.colors['dark-2']};
    }
    a:hover,
    a.active {
      > div {
        color: ${props => props.theme.global.colors['dark-1']};
      }
    }
  }
`;

const ProBadge = () => (
  <Box
    background="primary"
    round="xsmall"
    pad={{horizontal: '4px', vertical: '2px'}}
  >
    <Text size="8px" color="light-1" weight="bold" style={{lineHeight: '8px'}}>
      PRO
    </Text>
  </Box>
);

function MenuItem({
  onDisabledItemClick,
  textId,
  textDefault,
  Icon,
  disabled,
  children,
  to,
}) {
  const accordionRef = useRef(null);

  if (disabled) {
    return (
      <Box
        key={textId}
        onClick={e => {
          e.preventDefault();
          onDisabledItemClick();
        }}
        justify="between"
        align="center"
        direction="row"
      >
        <FormattedText
          id={textId}
          defaultMessage={textDefault}
          color="dark-3"
        />
        <ProBadge />
      </Box>
    );
  }

  return (
    <MenuLink key={textId} to={to}>
      <Box direction="row" gap="small" align="center">
        <FormattedText id={textId} defaultMessage={textDefault} />
        {Icon && <Icon size="small" />}
      </Box>
      {children.length > 0 && (
        <Box
          round="medium"
          gap="medium"
          background="light-1"
          type="accordion"
          ref={accordionRef}
        >
          {children.map(child => (
            <MenuItem
              key={child.to}
              {...child}
              onDisabledItemClick={onDisabledItemClick}
            />
          ))}
        </Box>
      )}
    </MenuLink>
  );
}

MenuItem.defaultProps = {
  children: [],
  Icon: null,
};

MenuItem.propTypes = {
  onDisabledItemClick: func.isRequired,
  textId: string.isRequired,
  textDefault: string.isRequired,
  Icon: node,
  to: string.isRequired,
  disabled: bool.isRequired,
  children: arrayOf(
    shape({
      textDefault: string,
      textId: string,
      to: string,
      disabled: bool,
    }),
  ),
};

export default MenuItem;
